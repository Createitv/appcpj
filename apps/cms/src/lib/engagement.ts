import config from '@payload-config';
import { getPayload, type Payload } from 'payload';
import { getSeedDataset } from '@app-picks/shared';
import {
  MAX_TOKEN_AGE_MS,
  MIN_LIKE_DWELL_MS,
  MIN_VIEW_DWELL_MS,
  POW_BITS_LIKE,
  POW_BITS_VIEW,
  SlidingWindowRateLimiter,
  buildVisitorSetCookieHeader,
  createEngagementToken,
  createSignedVisitorCookie,
  extractClientIp,
  getEngagementSecret,
  hashIp,
  hashIpSubnet,
  hashUserAgent,
  hmacHex,
  isAllowedRequestContext,
  isBotUserAgent,
  isValidTargetKeyFormat,
  parseCookies,
  resolveActorHash,
  verifyDwellWindow,
  verifyEngagementToken,
  verifyPow,
} from './engagement-crypto.js';
import { getAuthenticatedMember } from './member-auth.js';
import { memberActorHash } from './member-auth-crypto.js';

interface PgQueryResult<T = Record<string, unknown>> {
  rows: T[];
  rowCount: number | null;
}

interface PgClientLike {
  query<T = Record<string, unknown>>(text: string, values?: unknown[]): Promise<PgQueryResult<T>>;
  release(): void;
}

interface PgPoolLike {
  query<T = Record<string, unknown>>(text: string, values?: unknown[]): Promise<PgQueryResult<T>>;
  connect(): Promise<PgClientLike>;
}

let tablesReadyPromise: Promise<void> | null = null;
let lastNoncePruneMs = 0;

let validKeysCache: { expiresAt: number; keys: Set<string> } | null = null;
const VALID_KEYS_TTL_MS = 5 * 60 * 1000;

const viewRateLimiter = new SlidingWindowRateLimiter();
const likeRateLimiter = new SlidingWindowRateLimiter();

async function getPayloadAndPool(): Promise<{ payload: Payload; pool: PgPoolLike }> {
  const payload = await getPayload({ config });
  const db = payload.db as unknown as { pool?: PgPoolLike };
  if (!db?.pool) {
    throw new Error('PostgreSQL pool is unavailable on Payload DB adapter');
  }
  await ensureEngagementTables(db.pool);
  return { payload, pool: db.pool };
}

async function ensureEngagementTables(pool: PgPoolLike): Promise<void> {
  if (!tablesReadyPromise) {
    tablesReadyPromise = (async () => {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS article_engagement_counters (
          target_key TEXT PRIMARY KEY,
          views_count INTEGER NOT NULL DEFAULT 0 CHECK (views_count >= 0),
          likes_count INTEGER NOT NULL DEFAULT 0 CHECK (likes_count >= 0),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);

      await pool.query(`
        CREATE TABLE IF NOT EXISTS article_view_dedup (
          target_key TEXT NOT NULL,
          visitor_hash TEXT NOT NULL,
          ip_subnet_hash TEXT NOT NULL,
          last_viewed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          PRIMARY KEY (target_key, visitor_hash)
        );
      `);

      await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_article_view_dedup_subnet
        ON article_view_dedup (target_key, ip_subnet_hash, last_viewed_at);
      `);

      await pool.query(`
        CREATE TABLE IF NOT EXISTS article_likes (
          target_key TEXT NOT NULL,
          actor_hash TEXT NOT NULL,
          ip_subnet_hash TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          PRIMARY KEY (target_key, actor_hash)
        );
      `);

      await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_article_likes_subnet
        ON article_likes (target_key, ip_subnet_hash);
      `);

      await pool.query(`
        CREATE TABLE IF NOT EXISTS engagement_nonces (
          nonce TEXT PRIMARY KEY,
          expires_at TIMESTAMPTZ NOT NULL
        );
      `);

      await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_engagement_nonces_expires
        ON engagement_nonces (expires_at);
      `);
    })().catch((err) => {
      tablesReadyPromise = null;
      throw err;
    });
  }
  await tablesReadyPromise;
}

function maybePruneExpiredNonces(pool: PgPoolLike): void {
  const now = Date.now();
  if (now - lastNoncePruneMs < 15 * 60 * 1000) return;
  lastNoncePruneMs = now;
  void pool
    .query('DELETE FROM engagement_nonces WHERE expires_at < NOW()')
    .catch(() => {
      // Non-fatal background cleanup
    });
}

function collectSeedKeys(): Set<string> {
  const keys = new Set<string>();
  for (const target of ['cn', 'global'] as const) {
    const dataset = getSeedDataset(target);
    for (const app of dataset.apps) {
      if (app.slug) keys.add(`app:${app.slug}`);
    }
    for (const series of dataset.tutorialSeries) {
      if (!series.slug) continue;
      for (const ep of series.episodes) {
        if (ep.slug) keys.add(`tutorial:${series.slug}/${ep.slug}`);
      }
    }
  }
  return keys;
}

async function getValidTargetKeys(payload: Payload): Promise<Set<string>> {
  const now = Date.now();
  if (validKeysCache && validKeysCache.expiresAt > now) {
    return validKeysCache.keys;
  }

  const keys = collectSeedKeys();

  try {
    const appsRes = await payload.find({
      collection: 'apps',
      limit: 1000,
      depth: 0,
    });
    for (const doc of appsRes.docs as Array<{ slug?: unknown }>) {
      if (typeof doc.slug === 'string' && doc.slug) {
        keys.add(`app:${doc.slug}`);
      }
    }
  } catch {
    // Seed whitelist remains active if CMS apps table is not yet ready
  }

  try {
    const seriesRes = await payload.find({
      collection: 'tutorial-series',
      limit: 200,
      depth: 0,
    });
    for (const doc of seriesRes.docs as Array<{
      slug?: unknown;
      episodes?: Array<{ slug?: unknown }>;
    }>) {
      if (typeof doc.slug !== 'string' || !doc.slug) continue;
      if (Array.isArray(doc.episodes)) {
        for (const ep of doc.episodes) {
          if (typeof ep.slug === 'string' && ep.slug) {
            keys.add(`tutorial:${doc.slug}/${ep.slug}`);
          }
        }
      }
    }
  } catch {
    // Seed whitelist remains active
  }

  validKeysCache = {
    expiresAt: now + VALID_KEYS_TTL_MS,
    keys,
  };
  return keys;
}

export async function isWhitelistedTargetKey(
  payload: Payload,
  key: string,
): Promise<boolean> {
  if (!isValidTargetKeyFormat(key)) return false;
  const validKeys = await getValidTargetKeys(payload);
  return validKeys.has(key);
}

function isHttpsRequest(req: Request): boolean {
  const proto = (req.headers.get('x-forwarded-proto') || '').split(',')[0].trim().toLowerCase();
  if (proto === 'https') return true;
  return req.url.startsWith('https://');
}

function jsonNoStore(
  body: Record<string, unknown>,
  status = 200,
  extraHeaders?: Record<string, string>,
): Response {
  return Response.json(body, {
    status,
    headers: {
      'Cache-Control': 'no-store, no-cache, must-revalidate',
      ...extraHeaders,
    },
  });
}

async function queryCounterAndLiked(
  db: PgPoolLike | PgClientLike,
  key: string,
  actorHash: string | null,
): Promise<{ views: number; likes: number; liked: boolean }> {
  const counterRes = await db.query<{ views_count: number; likes_count: number }>(
    'SELECT views_count, likes_count FROM article_engagement_counters WHERE target_key = $1',
    [key],
  );
  const views = Number(counterRes.rows[0]?.views_count ?? 0);
  const likes = Number(counterRes.rows[0]?.likes_count ?? 0);

  let liked = false;
  if (actorHash) {
    const likeRes = await db.query<{ exists: number }>(
      'SELECT 1 AS exists FROM article_likes WHERE target_key = $1 AND actor_hash = $2 LIMIT 1',
      [key, actorHash],
    );
    liked = likeRes.rows.length > 0;
  }

  return { views, likes, liked };
}

export async function handleChallengeRequest(req: Request): Promise<Response> {
  const ctxCheck = isAllowedRequestContext(req.headers);
  if (!ctxCheck.ok) {
    return jsonNoStore({ ok: false, error: ctxCheck.reason || 'Forbidden' }, 403);
  }

  const url = new URL(req.url);
  const key = (url.searchParams.get('key') || '').trim();
  if (!isValidTargetKeyFormat(key)) {
    return jsonNoStore({ ok: false, error: 'Invalid target key format' }, 400);
  }

  const { payload, pool } = await getPayloadAndPool();
  if (!(await isWhitelistedTargetKey(payload, key))) {
    return jsonNoStore({ ok: false, error: 'Unknown target key' }, 404);
  }

  const secret = getEngagementSecret();
  const cookies = parseCookies(req.headers.get('cookie'));
  const authMember = await getAuthenticatedMember(req);
  const { actorHash: cookieActorHash, visitorCookie } = resolveActorHash(cookies, secret);
  const actorHash = authMember ? memberActorHash(authMember.member.id, secret) : cookieActorHash;

  let effectiveVisitor = visitorCookie;
  let setCookieHeader: string | undefined;
  if (!effectiveVisitor) {
    effectiveVisitor = createSignedVisitorCookie(secret);
    setCookieHeader = buildVisitorSetCookieHeader(effectiveVisitor.raw, isHttpsRequest(req));
  }

  const ip = extractClientIp(req.headers);
  const ipSubnetHash = hashIpSubnet(ip, secret);
  const uaHash = hashUserAgent(req.headers.get('user-agent') || '', secret);

  const { views, likes, liked } = await queryCounterAndLiked(pool, key, actorHash);
  const { token: challenge } = createEngagementToken({
    key,
    vidUuid: effectiveVisitor.vidUuid,
    ipSubnetHash,
    uaHash,
    secret,
  });

  return jsonNoStore(
    {
      ok: true,
      key,
      views,
      likes,
      liked,
      challenge,
      powBitsView: POW_BITS_VIEW,
      powBitsLike: POW_BITS_LIKE,
    },
    200,
    setCookieHeader ? { 'Set-Cookie': setCookieHeader } : undefined,
  );
}

export async function handleViewRequest(req: Request): Promise<Response> {
  const ua = req.headers.get('user-agent') || '';
  if (isBotUserAgent(ua)) {
    return jsonNoStore({ ok: false, error: 'Automated clients are not permitted' }, 403);
  }

  const ctxCheck = isAllowedRequestContext(req.headers);
  if (!ctxCheck.ok) {
    return jsonNoStore({ ok: false, error: ctxCheck.reason || 'Forbidden' }, 403);
  }

  const secret = getEngagementSecret();
  const ip = extractClientIp(req.headers);
  const ipHash = hashIp(ip, secret);
  if (!viewRateLimiter.check(ipHash, 25, 10 * 60 * 1000)) {
    return jsonNoStore({ ok: false, error: 'Rate limit exceeded' }, 429);
  }

  let body: { key?: unknown; challenge?: unknown; pow?: unknown; activeMs?: unknown };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return jsonNoStore({ ok: false, error: 'Invalid JSON body' }, 400);
  }

  const key = typeof body.key === 'string' ? body.key.trim() : '';
  const challenge = typeof body.challenge === 'string' ? body.challenge : '';
  const pow = typeof body.pow === 'string' ? body.pow : '';
  const activeMs = typeof body.activeMs === 'number' ? body.activeMs : NaN;

  if (!isValidTargetKeyFormat(key)) {
    return jsonNoStore({ ok: false, error: 'Invalid target key' }, 400);
  }

  const { payload, pool } = await getPayloadAndPool();
  if (!(await isWhitelistedTargetKey(payload, key))) {
    return jsonNoStore({ ok: false, error: 'Unknown target key' }, 404);
  }

  const parsedToken = verifyEngagementToken(challenge, secret);
  if (!parsedToken) {
    return jsonNoStore({ ok: false, error: 'Invalid challenge signature' }, 403);
  }

  const currentUaHash = hashUserAgent(ua, secret);
  const currentIpSubnetHash = hashIpSubnet(ip, secret);
  if (
    parsedToken.key !== key ||
    parsedToken.uaHash !== currentUaHash ||
    parsedToken.ipSubnetHash !== currentIpSubnetHash
  ) {
    return jsonNoStore({ ok: false, error: 'Challenge binding mismatch' }, 403);
  }

  const dwell = verifyDwellWindow(parsedToken.issuedAt, MIN_VIEW_DWELL_MS, MAX_TOKEN_AGE_MS);
  if (!dwell.ok || !Number.isFinite(activeMs) || activeMs < MIN_VIEW_DWELL_MS) {
    return jsonNoStore({ ok: false, error: dwell.reason || 'Insufficient active reading time' }, 422);
  }

  const requiredBits = Math.max(POW_BITS_VIEW, parsedToken.powBitsView);
  if (!verifyPow(challenge, 'view', pow, requiredBits)) {
    return jsonNoStore({ ok: false, error: 'Invalid proof-of-work' }, 403);
  }

  // Single-use nonce replay protection
  const nonceInsert = await pool.query<{ nonce: string }>(
    `INSERT INTO engagement_nonces (nonce, expires_at)
     VALUES ($1, NOW() + INTERVAL '2 hours')
     ON CONFLICT DO NOTHING
     RETURNING nonce`,
    [`view:${parsedToken.viewNonce}`],
  );
  if (nonceInsert.rows.length === 0) {
    return jsonNoStore({ ok: false, error: 'Replay detected' }, 409);
  }

  maybePruneExpiredNonces(pool);

  const cookies = parseCookies(req.headers.get('cookie'));
  const authMember = await getAuthenticatedMember(req);
  const { actorHash: cookieActorHash } = resolveActorHash(cookies, secret);
  const actorHash = authMember ? memberActorHash(authMember.member.id, secret) : cookieActorHash;
  const visitorHash = hmacHex(`${parsedToken.vidUuid}:${currentIpSubnetHash}`, secret);

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    const recentVisitor = await client.query<{ recent: number }>(
      `SELECT 1 AS recent
       FROM article_view_dedup
       WHERE target_key = $1
         AND visitor_hash = $2
         AND last_viewed_at > NOW() - INTERVAL '24 hours'
       LIMIT 1`,
      [key, visitorHash],
    );

    if (recentVisitor.rows.length > 0) {
      const current = await queryCounterAndLiked(client, key, actorHash);
      await client.query('COMMIT');
      return jsonNoStore({ ok: true, counted: false, ...current });
    }

    const subnetCountRes = await client.query<{ cnt: number }>(
      `SELECT COUNT(*)::int AS cnt
       FROM article_view_dedup
       WHERE target_key = $1
         AND ip_subnet_hash = $2
         AND last_viewed_at > NOW() - INTERVAL '24 hours'`,
      [key, currentIpSubnetHash],
    );
    const subnetDistinct = Number(subnetCountRes.rows[0]?.cnt ?? 0);
    if (subnetDistinct >= 5) {
      const current = await queryCounterAndLiked(client, key, actorHash);
      await client.query('COMMIT');
      return jsonNoStore({ ok: true, counted: false, ...current });
    }

    await client.query(
      `INSERT INTO article_view_dedup (target_key, visitor_hash, ip_subnet_hash, last_viewed_at)
       VALUES ($1, $2, $3, NOW())
       ON CONFLICT (target_key, visitor_hash)
       DO UPDATE SET ip_subnet_hash = EXCLUDED.ip_subnet_hash, last_viewed_at = NOW()`,
      [key, visitorHash, currentIpSubnetHash],
    );

    const updated = await client.query<{ views_count: number; likes_count: number }>(
      `INSERT INTO article_engagement_counters (target_key, views_count, likes_count, updated_at)
       VALUES ($1, 1, 0, NOW())
       ON CONFLICT (target_key)
       DO UPDATE SET views_count = article_engagement_counters.views_count + 1, updated_at = NOW()
       RETURNING views_count, likes_count`,
      [key],
    );

    let liked = false;
    if (actorHash) {
      const likeRes = await client.query<{ exists: number }>(
        'SELECT 1 AS exists FROM article_likes WHERE target_key = $1 AND actor_hash = $2 LIMIT 1',
        [key, actorHash],
      );
      liked = likeRes.rows.length > 0;
    }

    await client.query('COMMIT');
    return jsonNoStore({
      ok: true,
      counted: true,
      views: Number(updated.rows[0]?.views_count ?? 1),
      likes: Number(updated.rows[0]?.likes_count ?? 0),
      liked,
    });
  } catch (err) {
    await client.query('ROLLBACK').catch(() => {});
    throw err;
  } finally {
    client.release();
  }
}

export async function handleLikeRequest(req: Request): Promise<Response> {
  const ua = req.headers.get('user-agent') || '';
  if (isBotUserAgent(ua)) {
    return jsonNoStore({ ok: false, error: 'Automated clients are not permitted' }, 403);
  }

  const ctxCheck = isAllowedRequestContext(req.headers);
  if (!ctxCheck.ok) {
    return jsonNoStore({ ok: false, error: ctxCheck.reason || 'Forbidden' }, 403);
  }

  const secret = getEngagementSecret();
  const cookies = parseCookies(req.headers.get('cookie'));
  const authMember = await getAuthenticatedMember(req);
  if (authMember && (!authMember.member.email || !authMember.member.emailVerified)) {
    return jsonNoStore(
      {
        ok: false,
        code: 'EMAIL_BINDING_REQUIRED',
        error: '请先绑定并验证您的常用邮箱后再点赞收藏',
      },
      403,
    );
  }
  const { actorHash: cookieActorHash, visitorCookie } = resolveActorHash(cookies, secret);
  const actorHash = authMember ? memberActorHash(authMember.member.id, secret) : cookieActorHash;
  if (!actorHash) {
    return jsonNoStore({ ok: false, error: 'Cookie required' }, 403);
  }

  const ip = extractClientIp(req.headers);
  const ipHash = hashIp(ip, secret);
  if (!likeRateLimiter.check(ipHash, 8, 60 * 1000)) {
    return jsonNoStore({ ok: false, error: '操作过于频繁，请稍后再试' }, 429);
  }

  let body: { key?: unknown; token?: unknown; pow?: unknown };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return jsonNoStore({ ok: false, error: 'Invalid JSON body' }, 400);
  }

  const key = typeof body.key === 'string' ? body.key.trim() : '';
  const token = typeof body.token === 'string' ? body.token : '';
  const pow = typeof body.pow === 'string' ? body.pow : '';

  if (!isValidTargetKeyFormat(key)) {
    return jsonNoStore({ ok: false, error: 'Invalid target key' }, 400);
  }

  const { payload, pool } = await getPayloadAndPool();
  if (!(await isWhitelistedTargetKey(payload, key))) {
    return jsonNoStore({ ok: false, error: 'Unknown target key' }, 404);
  }

  const parsedToken = verifyEngagementToken(token, secret);
  if (!parsedToken) {
    return jsonNoStore({ ok: false, error: 'Invalid token signature' }, 403);
  }

  const currentUaHash = hashUserAgent(ua, secret);
  const currentIpSubnetHash = hashIpSubnet(ip, secret);
  if (
    parsedToken.key !== key ||
    parsedToken.uaHash !== currentUaHash ||
    parsedToken.ipSubnetHash !== currentIpSubnetHash
  ) {
    return jsonNoStore({ ok: false, error: 'Token binding mismatch' }, 403);
  }

  const dwell = verifyDwellWindow(parsedToken.issuedAt, MIN_LIKE_DWELL_MS, MAX_TOKEN_AGE_MS);
  if (!dwell.ok) {
    return jsonNoStore({ ok: false, error: dwell.reason || 'Please wait before liking' }, 422);
  }

  const requiredBits = Math.max(POW_BITS_LIKE, parsedToken.powBitsLike);
  if (!verifyPow(token, 'like', pow, requiredBits)) {
    return jsonNoStore({ ok: false, error: 'Invalid proof-of-work' }, 403);
  }

  // Consume single-use likeNonce
  const nonceInsert = await pool.query<{ nonce: string }>(
    `INSERT INTO engagement_nonces (nonce, expires_at)
     VALUES ($1, NOW() + INTERVAL '2 hours')
     ON CONFLICT DO NOTHING
     RETURNING nonce`,
    [`like:${parsedToken.likeNonce}`],
  );
  if (nonceInsert.rows.length === 0) {
    return jsonNoStore({ ok: false, error: 'Replay detected' }, 409);
  }

  maybePruneExpiredNonces(pool);

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    const existing = await client.query<{ exists: number }>(
      `SELECT 1 AS exists
       FROM article_likes
       WHERE target_key = $1 AND actor_hash = $2
       FOR UPDATE`,
      [key, actorHash],
    );

    let liked = false;
    if (existing.rows.length > 0) {
      await client.query(
        'DELETE FROM article_likes WHERE target_key = $1 AND actor_hash = $2',
        [key, actorHash],
      );
      liked = false;
    } else {
      if (actorHash.startsWith('vid:')) {
        const subnetLikes = await client.query<{ cnt: number }>(
          `SELECT COUNT(*)::int AS cnt
           FROM article_likes
           WHERE target_key = $1
             AND ip_subnet_hash = $2
             AND actor_hash LIKE 'vid:%'`,
          [key, currentIpSubnetHash],
        );
        if (Number(subnetLikes.rows[0]?.cnt ?? 0) >= 3) {
          await client.query('ROLLBACK');
          return jsonNoStore(
            { ok: false, error: '同一网络匿名点赞已达上限，微信登录后可继续点赞' },
            429,
          );
        }
      }

      await client.query(
        `INSERT INTO article_likes (target_key, actor_hash, ip_subnet_hash)
         VALUES ($1, $2, $3)
         ON CONFLICT (target_key, actor_hash) DO NOTHING`,
        [key, actorHash, currentIpSubnetHash],
      );
      liked = true;
    }

    const updated = await client.query<{ views_count: number; likes_count: number }>(
      `INSERT INTO article_engagement_counters (target_key, views_count, likes_count, updated_at)
       VALUES ($1, 0, (SELECT COUNT(*)::int FROM article_likes WHERE target_key = $1), NOW())
       ON CONFLICT (target_key)
       DO UPDATE SET
         likes_count = (SELECT COUNT(*)::int FROM article_likes WHERE target_key = $1),
         updated_at = NOW()
       RETURNING views_count, likes_count`,
      [key],
    );

    await client.query('COMMIT');

    const { token: nextLikeToken } = createEngagementToken({
      key,
      vidUuid: visitorCookie?.vidUuid || parsedToken.vidUuid,
      ipSubnetHash: currentIpSubnetHash,
      uaHash: currentUaHash,
      secret,
    });

    return jsonNoStore({
      ok: true,
      views: Number(updated.rows[0]?.views_count ?? 0),
      likes: Number(updated.rows[0]?.likes_count ?? 0),
      liked,
      nextLikeToken,
    });
  } catch (err) {
    await client.query('ROLLBACK').catch(() => {});
    throw err;
  } finally {
    client.release();
  }
}

export async function handleBatchRequest(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const rawKeys = (url.searchParams.get('keys') || '').trim();
  if (!rawKeys) {
    return jsonNoStore({ ok: true, stats: {} });
  }

  const candidateKeys = Array.from(
    new Set(
      rawKeys
        .split(',')
        .map((k) => k.trim())
        .filter((k) => isValidTargetKeyFormat(k)),
    ),
  ).slice(0, 60);

  if (candidateKeys.length === 0) {
    return jsonNoStore({ ok: true, stats: {} });
  }

  const { payload, pool } = await getPayloadAndPool();
  const validSet = await getValidTargetKeys(payload);
  const allowedKeys = candidateKeys.filter((k) => validSet.has(k));

  const stats: Record<string, { views: number; likes: number }> = {};
  for (const k of allowedKeys) {
    stats[k] = { views: 0, likes: 0 };
  }

  if (allowedKeys.length > 0) {
    const res = await pool.query<{
      target_key: string;
      views_count: number;
      likes_count: number;
    }>(
      `SELECT target_key, views_count, likes_count
       FROM article_engagement_counters
       WHERE target_key = ANY($1::text[])`,
      [allowedKeys],
    );

    for (const row of res.rows) {
      stats[row.target_key] = {
        views: Number(row.views_count ?? 0),
        likes: Number(row.likes_count ?? 0),
      };
    }
  }

  return jsonNoStore({ ok: true, stats });
}
