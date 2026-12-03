import crypto from 'node:crypto';
import config from '@payload-config';
import { getPayload, type Payload } from 'payload';
import { getSeedDataset } from '@app-picks/shared';
import {
  SlidingWindowRateLimiter,
  base64UrlDecode,
  base64UrlEncode,
  extractClientIp,
  getEngagementSecret,
  getWechatSecret,
  hashIp,
  hashIpSubnet,
  hashUserAgent,
  hmacBase64Url,
  isAllowedRequestContext,
  isBotUserAgent,
  normalizeIpSubnet,
  parseCookies,
  safeEqualStrings,
} from './engagement-crypto.js';
import {
  AUTH_POW_BITS,
  EMAIL_CODE_MAX_ATTEMPTS,
  EMAIL_CODE_TTL_MS,
  MEMBER_SESSION_COOKIE,
  SESSION_TTL_REMEMBER_SEC,
  SESSION_TTL_SHORT_SEC,
  buildClearCookieHeader,
  buildMemberSessionCookie,
  createAuthChallenge,
  generateSessionToken,
  generateSixDigitCode,
  hashEmailCode,
  hashPassword,
  hashSessionToken,
  isDevSimulatorAllowed,
  isValidEmail,
  isWechatConfigured,
  memberActorHash,
  normalizeEmail,
  sanitizeBio,
  sanitizeDisplayName,
  validatePassword,
  verifyAuthChallenge,
  verifyAuthPow,
  verifyPassword,
} from './member-auth-crypto.js';
import {
  isEmailDeliveryConfigured,
  sendVerificationEmail,
  type EmailCodePurpose,
} from './mailer.js';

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

interface MemberRow {
  id: string;
  email: string | null;
  email_verified: boolean;
  password_hash: string | null;
  wechat_openid: string | null;
  wechat_unionid: string | null;
  google_sub: string | null;
  github_id: string | null;
  github_login: string | null;
  display_name: string;
  avatar_url: string | null;
  bio: string;
  marketing_subscribed: boolean;
  unsubscribe_token: string | null;
  status: string;
  last_login_at: string | Date | null;
  created_at: string | Date;
  updated_at: string | Date;
}

export interface PublicMember {
  id: string;
  email: string | null;
  emailVerified: boolean;
  hasPassword: boolean;
  hasWechat: boolean;
  hasGoogle: boolean;
  hasGithub: boolean;
  githubLogin: string | null;
  displayName: string;
  avatarUrl: string | null;
  bio: string;
  marketingSubscribed: boolean;
  createdAt: string;
}

function generateUnsubscribeToken(): string {
  return crypto.randomBytes(24).toString('hex');
}

export function isSyntheticNoReplyEmail(email: string | null | undefined): boolean {
  if (!email) return true;
  const lower = email.trim().toLowerCase();
  if (!lower) return true;
  return lower.endsWith('@users.noreply.github.com');
}

export function memberRequiresEmailBinding(member: {
  email: string | null;
  emailVerified: boolean;
}): boolean {
  return !member.email || !member.emailVerified || isSyntheticNoReplyEmail(member.email);
}

export interface AuthenticatedContext {
  member: PublicMember;
  rawMember: MemberRow;
  sessionId: string;
}

let memberTablesPromise: Promise<void> | null = null;
let lastSessionPruneMs = 0;

const registerIpLimiter = new SlidingWindowRateLimiter();
const loginFailEmailLimiter = new SlidingWindowRateLimiter();
const loginFailIpLimiter = new SlidingWindowRateLimiter();
const otpSendIpLimiter = new SlidingWindowRateLimiter();
const otpCooldownEmail = new Map<string, number>();

const VALID_PURPOSES = new Set<EmailCodePurpose>([
  'register',
  'login',
  'reset_password',
  'bind_email',
]);

async function getPayloadAndPool(): Promise<{ payload: Payload; pool: PgPoolLike }> {
  const payload = await getPayload({ config });
  const db = payload.db as unknown as { pool?: PgPoolLike };
  if (!db?.pool) {
    throw new Error('PostgreSQL pool is unavailable on Payload DB adapter');
  }
  await ensureMemberTables(db.pool);
  return { payload, pool: db.pool };
}

export async function ensureMemberTables(pool: PgPoolLike): Promise<void> {
  if (!memberTablesPromise) {
    memberTablesPromise = (async () => {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS site_members (
          id TEXT PRIMARY KEY,
          email TEXT UNIQUE,
          email_verified BOOLEAN NOT NULL DEFAULT FALSE,
          password_hash TEXT,
          wechat_openid TEXT UNIQUE,
          wechat_unionid TEXT,
          google_sub TEXT UNIQUE,
          github_id TEXT UNIQUE,
          github_login TEXT,
          display_name TEXT NOT NULL,
          avatar_url TEXT,
          bio TEXT NOT NULL DEFAULT '',
          marketing_subscribed BOOLEAN NOT NULL DEFAULT TRUE,
          unsubscribe_token TEXT,
          status TEXT NOT NULL DEFAULT 'active',
          last_login_at TIMESTAMPTZ,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);

      await pool.query(`ALTER TABLE site_members ADD COLUMN IF NOT EXISTS google_sub TEXT UNIQUE;`);
      await pool.query(`ALTER TABLE site_members ADD COLUMN IF NOT EXISTS github_id TEXT UNIQUE;`);
      await pool.query(`ALTER TABLE site_members ADD COLUMN IF NOT EXISTS github_login TEXT;`);
      await pool.query(
        `ALTER TABLE site_members ADD COLUMN IF NOT EXISTS marketing_subscribed BOOLEAN NOT NULL DEFAULT TRUE;`,
      );
      await pool.query(`ALTER TABLE site_members ADD COLUMN IF NOT EXISTS unsubscribe_token TEXT;`);
      await pool.query(`
        CREATE UNIQUE INDEX IF NOT EXISTS idx_site_members_unsubscribe_token
        ON site_members (unsubscribe_token)
        WHERE unsubscribe_token IS NOT NULL;
      `);
      await pool.query(`
        UPDATE site_members
        SET unsubscribe_token = md5(random()::text || clock_timestamp()::text || id) || substr(md5(id || random()::text), 1, 16)
        WHERE unsubscribe_token IS NULL;
      `);

      await pool.query(`
        CREATE TABLE IF NOT EXISTS site_sessions (
          id TEXT PRIMARY KEY,
          member_id TEXT NOT NULL REFERENCES site_members(id) ON DELETE CASCADE,
          token_hash TEXT NOT NULL UNIQUE,
          user_agent TEXT,
          ip_subnet TEXT,
          expires_at TIMESTAMPTZ NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);

      await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_site_sessions_member_id
        ON site_sessions (member_id);
      `);

      await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_site_sessions_expires_at
        ON site_sessions (expires_at);
      `);

      await pool.query(`
        CREATE TABLE IF NOT EXISTS site_email_codes (
          id SERIAL PRIMARY KEY,
          email TEXT NOT NULL,
          purpose TEXT NOT NULL,
          code_hash TEXT NOT NULL,
          attempts INTEGER NOT NULL DEFAULT 0,
          expires_at TIMESTAMPTZ NOT NULL,
          used_at TIMESTAMPTZ,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);

      await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_site_email_codes_lookup
        ON site_email_codes (email, purpose, created_at DESC);
      `);
    })().catch((err) => {
      memberTablesPromise = null;
      throw err;
    });
  }
  await memberTablesPromise;
}

function maybePruneExpiredSessions(pool: PgPoolLike): void {
  const now = Date.now();
  if (now - lastSessionPruneMs < 30 * 60 * 1000) return;
  lastSessionPruneMs = now;
  void pool.query('DELETE FROM site_sessions WHERE expires_at < NOW()').catch(() => {});
  void pool
    .query("DELETE FROM site_email_codes WHERE expires_at < NOW() - INTERVAL '1 day'")
    .catch(() => {});
}

function toPublicMember(row: MemberRow): PublicMember {
  return {
    id: row.id,
    email: row.email,
    emailVerified: Boolean(row.email_verified),
    hasPassword: Boolean(row.password_hash),
    hasWechat: Boolean(row.wechat_openid),
    hasGoogle: Boolean(row.google_sub),
    hasGithub: Boolean(row.github_id),
    githubLogin: row.github_login || null,
    displayName: row.display_name,
    avatarUrl: row.avatar_url || null,
    bio: row.bio || '',
    marketingSubscribed: row.marketing_subscribed !== false,
    createdAt:
      row.created_at instanceof Date ? row.created_at.toISOString() : String(row.created_at),
  };
}

function isHttpsRequest(req: Request): boolean {
  const proto = (req.headers.get('x-forwarded-proto') || '').split(',')[0].trim().toLowerCase();
  if (proto === 'https') return true;
  return req.url.startsWith('https://');
}

function jsonNoStore(
  body: Record<string, unknown>,
  status = 200,
  setCookies?: string[],
): Response {
  const headers = new Headers({
    'Cache-Control': 'no-store, no-cache, must-revalidate',
  });
  if (setCookies) {
    for (const c of setCookies) {
      headers.append('Set-Cookie', c);
    }
  }
  return Response.json(body, { status, headers });
}

async function createMemberSession(params: {
  pool: PgPoolLike;
  memberId: string;
  req: Request;
  remember?: boolean;
}): Promise<{ rawToken: string; sessionId: string; maxAgeSec: number }> {
  const { pool, memberId, req, remember = true } = params;
  const sessionId = crypto.randomUUID();
  const { rawToken, tokenHash } = generateSessionToken();
  const maxAgeSec = remember ? SESSION_TTL_REMEMBER_SEC : SESSION_TTL_SHORT_SEC;
  const ua = (req.headers.get('user-agent') || '').slice(0, 300);
  const ipSubnet = normalizeIpSubnet(extractClientIp(req.headers));

  await pool.query(
    `INSERT INTO site_sessions (id, member_id, token_hash, user_agent, ip_subnet, expires_at)
     VALUES ($1, $2, $3, $4, $5, NOW() + ($6 * INTERVAL '1 second'))`,
    [sessionId, memberId, tokenHash, ua, ipSubnet, maxAgeSec],
  );

  await pool.query(
    'UPDATE site_members SET last_login_at = NOW(), updated_at = NOW() WHERE id = $1',
    [memberId],
  );

  maybePruneExpiredSessions(pool);
  return { rawToken, sessionId, maxAgeSec };
}

export async function getAuthenticatedMember(req: Request): Promise<AuthenticatedContext | null> {
  const cookies = parseCookies(req.headers.get('cookie'));
  const rawToken = cookies[MEMBER_SESSION_COOKIE];
  if (!rawToken || rawToken.length < 32) return null;

  const { pool } = await getPayloadAndPool();
  const tokenHash = hashSessionToken(rawToken);
  const res = await pool.query<MemberRow & { session_id: string }>(
    `SELECT
       s.id AS session_id,
       m.id, m.email, m.email_verified, m.password_hash,
       m.wechat_openid, m.wechat_unionid, m.google_sub, m.github_id, m.github_login,
       m.display_name, m.avatar_url, m.bio, m.marketing_subscribed, m.unsubscribe_token,
       m.status, m.last_login_at,
       m.created_at, m.updated_at
     FROM site_sessions s
     INNER JOIN site_members m ON m.id = s.member_id
     WHERE s.token_hash = $1
       AND s.expires_at > NOW()
       AND m.status = 'active'
     LIMIT 1`,
    [tokenHash],
  );

  const row = res.rows[0];
  if (!row) return null;
  return {
    member: toPublicMember(row),
    rawMember: row,
    sessionId: row.session_id,
  };
}

function verifyAntiBotChallengeFromReq(
  req: Request,
  challenge: unknown,
  pow: unknown,
): { ok: boolean; error?: string; status?: number } {
  const ua = req.headers.get('user-agent') || '';
  if (isBotUserAgent(ua)) {
    return { ok: false, error: '不支持自动化脚本请求', status: 403 };
  }
  const ctx = isAllowedRequestContext(req.headers);
  if (!ctx.ok) {
    return { ok: false, error: ctx.reason || '非法来源请求', status: 403 };
  }
  if (typeof challenge !== 'string' || typeof pow !== 'string') {
    return { ok: false, error: '缺少人机校验凭证，请刷新后重试', status: 400 };
  }
  const secret = getEngagementSecret();
  const ipSubnetHash = hashIpSubnet(extractClientIp(req.headers), secret);
  const uaHash = hashUserAgent(ua, secret);

  const parsed = verifyAuthChallenge(challenge, ipSubnetHash, uaHash, secret);
  if (!parsed) {
    return { ok: false, error: '人机校验已失效，请重新提交', status: 403 };
  }
  const requiredBits = Math.max(AUTH_POW_BITS, parsed.powBits);
  if (!verifyAuthPow(challenge, pow, requiredBits)) {
    return { ok: false, error: '安全校验未通过，请重试', status: 403 };
  }
  return { ok: true };
}

async function consumeEmailCode(
  pool: PgPoolLike,
  email: string,
  purpose: EmailCodePurpose | EmailCodePurpose[],
  code: string,
): Promise<{ ok: boolean; error?: string; status?: number }> {
  const normalized = normalizeEmail(email);
  const cleanCode = code.trim();
  if (!/^\d{6}$/.test(cleanCode)) {
    return { ok: false, error: '请输入 6 位数字验证码', status: 400 };
  }

  const purposes = Array.isArray(purpose) ? purpose : [purpose];
  const res = await pool.query<{
    id: number;
    purpose: EmailCodePurpose;
    code_hash: string;
    attempts: number;
  }>(
    `SELECT id, purpose, code_hash, attempts
     FROM site_email_codes
     WHERE email = $1
       AND purpose = ANY($2::text[])
       AND used_at IS NULL
       AND expires_at > NOW()
     ORDER BY created_at DESC
     LIMIT 1`,
    [normalized, purposes],
  );

  const record = res.rows[0];
  if (!record) {
    return { ok: false, error: '验证码不存在或已过期，请重新获取', status: 400 };
  }

  if (Number(record.attempts) >= EMAIL_CODE_MAX_ATTEMPTS) {
    await pool.query('UPDATE site_email_codes SET used_at = NOW() WHERE id = $1', [record.id]);
    return { ok: false, error: '验证码错误次数过多，已失效，请重新获取', status: 429 };
  }

  const expectedHash = hashEmailCode(normalized, record.purpose, cleanCode);
  if (!safeEqualStrings(expectedHash, record.code_hash)) {
    const nextAttempts = Number(record.attempts) + 1;
    if (nextAttempts >= EMAIL_CODE_MAX_ATTEMPTS) {
      await pool.query(
        'UPDATE site_email_codes SET attempts = $2, used_at = NOW() WHERE id = $1',
        [record.id, nextAttempts],
      );
      return { ok: false, error: '验证码错误次数过多，已失效，请重新获取', status: 429 };
    }
    await pool.query('UPDATE site_email_codes SET attempts = $2 WHERE id = $1', [
      record.id,
      nextAttempts,
    ]);
    return { ok: false, error: '验证码不正确，请核对后重试', status: 400 };
  }

  await pool.query('UPDATE site_email_codes SET used_at = NOW() WHERE id = $1', [record.id]);
  return { ok: true };
}

export async function handleProvidersRequest(): Promise<Response> {
  const wechatConfigured = isWechatConfigured();
  const googleClientId = (process.env.GOOGLE_CLIENT_ID || '').trim();
  const googleClientSecret = (process.env.GOOGLE_CLIENT_SECRET || '').trim();
  const githubClientId = (process.env.GITHUB_CLIENT_ID || '').trim();
  const githubClientSecret = (process.env.GITHUB_CLIENT_SECRET || '').trim();
  const githubMode: 'redirect' | 'device' | 'none' = githubClientId
    ? githubClientSecret
      ? 'redirect'
      : 'device'
    : 'none';

  return jsonNoStore({
    ok: true,
    emailPassword: true,
    emailOtp: isEmailDeliveryConfigured(),
    wechatQr: wechatConfigured || isDevSimulatorAllowed(),
    wechatConfigured,
    google: Boolean(googleClientId && googleClientSecret),
    github: Boolean(githubClientId),
    githubMode,
  });
}

export async function handleAuthChallengeRequest(req: Request): Promise<Response> {
  const ctx = isAllowedRequestContext(req.headers);
  if (!ctx.ok) {
    return jsonNoStore({ ok: false, error: ctx.reason || 'Forbidden' }, 403);
  }
  const secret = getEngagementSecret();
  const ipSubnetHash = hashIpSubnet(extractClientIp(req.headers), secret);
  const uaHash = hashUserAgent(req.headers.get('user-agent') || '', secret);
  const { challenge } = createAuthChallenge({ ipSubnetHash, uaHash, secret });
  return jsonNoStore({
    ok: true,
    challenge,
    powBits: AUTH_POW_BITS,
  });
}

export async function handleEmailRegisterRequest(req: Request): Promise<Response> {
  let body: {
    email?: unknown;
    password?: unknown;
    displayName?: unknown;
    challenge?: unknown;
    pow?: unknown;
    code?: unknown;
    marketingSubscribed?: unknown;
  };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return jsonNoStore({ ok: false, error: '请求格式不正确' }, 400);
  }

  const botCheck = verifyAntiBotChallengeFromReq(req, body.challenge, body.pow);
  if (!botCheck.ok) {
    return jsonNoStore({ ok: false, error: botCheck.error || '校验失败' }, botCheck.status || 403);
  }

  const ipHash = hashIp(extractClientIp(req.headers));
  if (!registerIpLimiter.check(ipHash, 5, 60 * 60 * 1000)) {
    return jsonNoStore({ ok: false, error: '当前网络注册过于频繁，请 1 小时后再试' }, 429);
  }

  const email = typeof body.email === 'string' ? normalizeEmail(body.email) : '';
  const password = typeof body.password === 'string' ? body.password : '';
  const displayNameRaw = typeof body.displayName === 'string' ? body.displayName : '';
  const code = typeof body.code === 'string' ? body.code.trim() : '';
  const marketingSubscribed = body.marketingSubscribed !== false;

  if (!isValidEmail(email) || isSyntheticNoReplyEmail(email)) {
    return jsonNoStore({ ok: false, error: '请输入有效的常用邮箱地址' }, 400);
  }

  const pwCheck = validatePassword(password);
  if (!pwCheck.ok) {
    return jsonNoStore({ ok: false, error: pwCheck.error || '密码格式不符合要求' }, 400);
  }

  const emailDeliveryEnabled = isEmailDeliveryConfigured();
  if (emailDeliveryEnabled && !code) {
    return jsonNoStore(
      {
        ok: false,
        code: 'EMAIL_CODE_REQUIRED',
        error: '请先获取并输入 6 位邮箱验证码完成验证',
      },
      400,
    );
  }

  const { pool } = await getPayloadAndPool();

  const existing = await pool.query<{ id: string }>(
    'SELECT id FROM site_members WHERE email = $1 LIMIT 1',
    [email],
  );
  if (existing.rows.length > 0) {
    return jsonNoStore({ ok: false, error: '该邮箱已注册，请直接登录' }, 409);
  }

  let emailVerified = false;
  if (emailDeliveryEnabled || code) {
    const codeCheck = await consumeEmailCode(pool, email, ['register', 'login'], code);
    if (!codeCheck.ok) {
      return jsonNoStore(
        { ok: false, error: codeCheck.error || '验证码无效' },
        codeCheck.status || 400,
      );
    }
    emailVerified = true;
  }

  const memberId = crypto.randomUUID();
  const passwordHash = await hashPassword(password);
  const displayName = sanitizeDisplayName(displayNameRaw, email);
  const unsubscribeToken = generateUnsubscribeToken();

  const inserted = await pool.query<MemberRow>(
    `INSERT INTO site_members (
       id, email, email_verified, password_hash, display_name, marketing_subscribed, unsubscribe_token
     )
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
    [memberId, email, emailVerified, passwordHash, displayName, marketingSubscribed, unsubscribeToken],
  );

  const memberRow = inserted.rows[0];
  const { rawToken, maxAgeSec } = await createMemberSession({
    pool,
    memberId: memberRow.id,
    req,
    remember: true,
  });

  return jsonNoStore(
    { ok: true, member: toPublicMember(memberRow) },
    201,
    [buildMemberSessionCookie(rawToken, maxAgeSec, isHttpsRequest(req))],
  );
}

export async function handleEmailLoginRequest(req: Request): Promise<Response> {
  let body: {
    email?: unknown;
    password?: unknown;
    remember?: unknown;
    challenge?: unknown;
    pow?: unknown;
  };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return jsonNoStore({ ok: false, error: '请求格式不正确' }, 400);
  }

  const botCheck = verifyAntiBotChallengeFromReq(req, body.challenge, body.pow);
  if (!botCheck.ok) {
    return jsonNoStore({ ok: false, error: botCheck.error || '校验失败' }, botCheck.status || 403);
  }

  const email = typeof body.email === 'string' ? normalizeEmail(body.email) : '';
  const password = typeof body.password === 'string' ? body.password : '';
  const remember = body.remember !== false;

  if (!isValidEmail(email) || !password) {
    return jsonNoStore({ ok: false, error: '请输入正确的邮箱和密码' }, 400);
  }

  const ipHash = hashIp(extractClientIp(req.headers));
  if (
    loginFailEmailLimiter.isLimited(email, 6, 10 * 60 * 1000) ||
    loginFailIpLimiter.isLimited(ipHash, 6, 10 * 60 * 1000)
  ) {
    return jsonNoStore({ ok: false, error: '密码错误次数过多，请 10 分钟后再试' }, 429);
  }

  const { pool } = await getPayloadAndPool();

  const res = await pool.query<MemberRow>(
    'SELECT * FROM site_members WHERE email = $1 LIMIT 1',
    [email],
  );
  const memberRow = res.rows[0];

  const validPw =
    memberRow && memberRow.status === 'active'
      ? await verifyPassword(password, memberRow.password_hash)
      : false;

  if (!validPw || !memberRow) {
    loginFailEmailLimiter.record(email, 10 * 60 * 1000);
    loginFailIpLimiter.record(ipHash, 10 * 60 * 1000);
    if (
      loginFailEmailLimiter.isLimited(email, 6, 10 * 60 * 1000) ||
      loginFailIpLimiter.isLimited(ipHash, 6, 10 * 60 * 1000)
    ) {
      return jsonNoStore({ ok: false, error: '密码错误次数过多，请 10 分钟后再试' }, 429);
    }
    return jsonNoStore({ ok: false, error: '邮箱或密码不正确' }, 401);
  }

  if (!memberRow.email_verified) {
    return jsonNoStore(
      {
        ok: false,
        code: 'EMAIL_VERIFICATION_REQUIRED',
        email: memberRow.email,
        error: '为保障账号安全，请先完成邮箱验证码核验',
      },
      403,
    );
  }

  const { rawToken, maxAgeSec } = await createMemberSession({
    pool,
    memberId: memberRow.id,
    req,
    remember,
  });

  return jsonNoStore(
    { ok: true, member: toPublicMember(memberRow) },
    200,
    [buildMemberSessionCookie(rawToken, maxAgeSec, isHttpsRequest(req))],
  );
}

export async function handleEmailSendCodeRequest(req: Request): Promise<Response> {
  let body: { email?: unknown; purpose?: unknown; challenge?: unknown; pow?: unknown };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return jsonNoStore({ ok: false, error: '请求格式不正确' }, 400);
  }

  const botCheck = verifyAntiBotChallengeFromReq(req, body.challenge, body.pow);
  if (!botCheck.ok) {
    return jsonNoStore({ ok: false, error: botCheck.error || '校验失败' }, botCheck.status || 403);
  }

  const email = typeof body.email === 'string' ? normalizeEmail(body.email) : '';
  const purpose = (typeof body.purpose === 'string' ? body.purpose.trim() : '') as EmailCodePurpose;
  if (!isValidEmail(email) || isSyntheticNoReplyEmail(email)) {
    return jsonNoStore({ ok: false, error: '请输入有效的常用邮箱地址' }, 400);
  }
  if (!VALID_PURPOSES.has(purpose)) {
    return jsonNoStore({ ok: false, error: '不支持的验证码用途' }, 400);
  }
  if (purpose === 'bind_email') {
    const auth = await getAuthenticatedMember(req);
    if (!auth) {
      return jsonNoStore({ ok: false, error: '请先登录后再绑定邮箱' }, 401);
    }
  }

  if (!isEmailDeliveryConfigured()) {
    return jsonNoStore(
      {
        ok: false,
        error: '邮件验证码通道尚未配置发信密钥，请直接使用「邮箱 + 密码」注册或登录',
      },
      503,
    );
  }

  const now = Date.now();
  const lastSent = otpCooldownEmail.get(email) ?? 0;
  if (now - lastSent < 60_000) {
    const waitSec = Math.ceil((60_000 - (now - lastSent)) / 1000);
    return jsonNoStore({ ok: false, error: `发送过于频繁，请 ${waitSec} 秒后再试` }, 429);
  }

  const ipHash = hashIp(extractClientIp(req.headers));
  if (!otpSendIpLimiter.check(ipHash, 5, 60 * 60 * 1000)) {
    return jsonNoStore({ ok: false, error: '验证码发送已达上限，请 1 小时后再试' }, 429);
  }

  const { pool } = await getPayloadAndPool();
  const code = generateSixDigitCode();
  const codeHash = hashEmailCode(email, purpose, code);

  await pool.query(
    `INSERT INTO site_email_codes (email, purpose, code_hash, expires_at)
     VALUES ($1, $2, $3, NOW() + ($4 * INTERVAL '1 millisecond'))`,
    [email, purpose, codeHash, EMAIL_CODE_TTL_MS],
  );

  const sendResult = await sendVerificationEmail({ to: email, code, purpose });
  if (!sendResult.ok) {
    return jsonNoStore(
      { ok: false, error: sendResult.error || '验证码发送失败' },
      sendResult.error?.includes('发信密钥') ? 503 : 500,
    );
  }

  otpCooldownEmail.set(email, now);
  return jsonNoStore({
    ok: true,
    cooldownSeconds: 60,
    ...(sendResult.provider === 'dev_console' ? { devHint: '验证码已打印到服务端控制台日志' } : {}),
  });
}

export async function handleEmailCodeLoginRequest(req: Request): Promise<Response> {
  const ctx = isAllowedRequestContext(req.headers);
  if (!ctx.ok) {
    return jsonNoStore({ ok: false, error: ctx.reason || 'Forbidden' }, 403);
  }

  let body: { email?: unknown; code?: unknown; remember?: unknown };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return jsonNoStore({ ok: false, error: '请求格式不正确' }, 400);
  }

  const email = typeof body.email === 'string' ? normalizeEmail(body.email) : '';
  const code = typeof body.code === 'string' ? body.code : '';
  const remember = body.remember !== false;

  if (!isValidEmail(email) || isSyntheticNoReplyEmail(email)) {
    return jsonNoStore({ ok: false, error: '请输入有效的常用邮箱地址' }, 400);
  }

  const { pool } = await getPayloadAndPool();
  const codeCheck = await consumeEmailCode(pool, email, ['login', 'register'], code);
  if (!codeCheck.ok) {
    return jsonNoStore(
      { ok: false, error: codeCheck.error || '验证码无效' },
      codeCheck.status || 400,
    );
  }

  const existing = await pool.query<MemberRow>(
    'SELECT * FROM site_members WHERE email = $1 LIMIT 1',
    [email],
  );

  let memberRow = existing.rows[0];
  if (!memberRow) {
    const memberId = crypto.randomUUID();
    const displayName = sanitizeDisplayName('', email);
    const unsubscribeToken = generateUnsubscribeToken();
    const created = await pool.query<MemberRow>(
      `INSERT INTO site_members (
         id, email, email_verified, display_name, marketing_subscribed, unsubscribe_token
       )
       VALUES ($1, $2, TRUE, $3, TRUE, $4)
       RETURNING *`,
      [memberId, email, displayName, unsubscribeToken],
    );
    memberRow = created.rows[0];
  } else {
    if (memberRow.status !== 'active') {
      return jsonNoStore({ ok: false, error: '账号已被暂停使用' }, 403);
    }
    if (!memberRow.email_verified) {
      const updated = await pool.query<MemberRow>(
        'UPDATE site_members SET email_verified = TRUE, updated_at = NOW() WHERE id = $1 RETURNING *',
        [memberRow.id],
      );
      memberRow = updated.rows[0] ?? memberRow;
    }
  }

  const { rawToken, maxAgeSec } = await createMemberSession({
    pool,
    memberId: memberRow.id,
    req,
    remember,
  });

  return jsonNoStore(
    { ok: true, member: toPublicMember(memberRow) },
    200,
    [buildMemberSessionCookie(rawToken, maxAgeSec, isHttpsRequest(req))],
  );
}

export async function handleEmailVerifyAndLoginRequest(req: Request): Promise<Response> {
  return handleEmailCodeLoginRequest(req);
}

export async function handleEmailBindRequest(req: Request): Promise<Response> {
  const ctx = isAllowedRequestContext(req.headers);
  if (!ctx.ok) {
    return jsonNoStore({ ok: false, error: ctx.reason || 'Forbidden' }, 403);
  }

  const auth = await getAuthenticatedMember(req);
  if (!auth) {
    return jsonNoStore({ ok: false, error: '请先登录' }, 401);
  }

  let body: { email?: unknown; code?: unknown; marketingSubscribed?: unknown };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return jsonNoStore({ ok: false, error: '请求格式不正确' }, 400);
  }

  const email = typeof body.email === 'string' ? normalizeEmail(body.email) : '';
  const code = typeof body.code === 'string' ? body.code.trim() : '';
  const marketingSubscribed =
    typeof body.marketingSubscribed === 'boolean' ? body.marketingSubscribed : null;

  if (!isValidEmail(email) || isSyntheticNoReplyEmail(email)) {
    return jsonNoStore({ ok: false, error: '请输入有效的常用邮箱地址' }, 400);
  }

  const { pool } = await getPayloadAndPool();
  const codeCheck = await consumeEmailCode(pool, email, 'bind_email', code);
  if (!codeCheck.ok) {
    return jsonNoStore(
      { ok: false, error: codeCheck.error || '验证码无效' },
      codeCheck.status || 400,
    );
  }

  const dup = await pool.query<{ id: string }>(
    'SELECT id FROM site_members WHERE email = $1 AND id <> $2 LIMIT 1',
    [email, auth.member.id],
  );
  if (dup.rows.length > 0) {
    return jsonNoStore({ ok: false, error: '该邮箱已被其他账号使用，请更换邮箱' }, 409);
  }

  const updated = await pool.query<MemberRow>(
    `UPDATE site_members
     SET email = $2,
         email_verified = TRUE,
         marketing_subscribed = COALESCE($3, marketing_subscribed),
         unsubscribe_token = COALESCE(unsubscribe_token, $4),
         updated_at = NOW()
     WHERE id = $1
     RETURNING *`,
    [auth.member.id, email, marketingSubscribed, generateUnsubscribeToken()],
  );

  const nextMember = toPublicMember(updated.rows[0] ?? auth.rawMember);
  return jsonNoStore({
    ok: true,
    member: nextMember,
    requiresEmailBinding: memberRequiresEmailBinding(nextMember),
  });
}

export async function handleEmailResetPasswordRequest(req: Request): Promise<Response> {
  const ctx = isAllowedRequestContext(req.headers);
  if (!ctx.ok) {
    return jsonNoStore({ ok: false, error: ctx.reason || 'Forbidden' }, 403);
  }

  let body: { email?: unknown; code?: unknown; newPassword?: unknown };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return jsonNoStore({ ok: false, error: '请求格式不正确' }, 400);
  }

  const email = typeof body.email === 'string' ? normalizeEmail(body.email) : '';
  const code = typeof body.code === 'string' ? body.code : '';
  const newPassword = typeof body.newPassword === 'string' ? body.newPassword : '';

  if (!isValidEmail(email)) {
    return jsonNoStore({ ok: false, error: '请输入有效的邮箱地址' }, 400);
  }
  const pwCheck = validatePassword(newPassword);
  if (!pwCheck.ok) {
    return jsonNoStore({ ok: false, error: pwCheck.error || '密码格式不符合要求' }, 400);
  }

  const { pool } = await getPayloadAndPool();
  const codeCheck = await consumeEmailCode(pool, email, 'reset_password', code);
  if (!codeCheck.ok) {
    return jsonNoStore(
      { ok: false, error: codeCheck.error || '验证码无效' },
      codeCheck.status || 400,
    );
  }

  const existing = await pool.query<MemberRow>(
    'SELECT * FROM site_members WHERE email = $1 LIMIT 1',
    [email],
  );
  const memberRow = existing.rows[0];
  if (!memberRow) {
    return jsonNoStore({ ok: false, error: '该邮箱尚未注册' }, 404);
  }

  const newHash = await hashPassword(newPassword);
  await pool.query(
    'UPDATE site_members SET password_hash = $2, email_verified = TRUE, updated_at = NOW() WHERE id = $1',
    [memberRow.id, newHash],
  );
  // Revoke all old sessions after password reset
  await pool.query('DELETE FROM site_sessions WHERE member_id = $1', [memberRow.id]);

  return jsonNoStore({ ok: true, message: '密码已重置，请使用新密码登录' });
}

function getWechatAppConfig(mode: 'open' | 'mp'): {
  appId: string;
  appSecret: string;
  callbackUrl: string;
} {
  const appId =
    (mode === 'mp' ? process.env.WECHAT_MP_APP_ID : process.env.WECHAT_OPEN_APP_ID) ||
    process.env.WECHAT_APP_ID ||
    '';
  const appSecret =
    (mode === 'mp' ? process.env.WECHAT_MP_APP_SECRET : process.env.WECHAT_OPEN_APP_SECRET) ||
    process.env.WECHAT_APP_SECRET ||
    '';
  const defaultCallback = `${(process.env.WEB_PUBLIC_URL || process.env.CMS_PUBLIC_URL || 'https://appcpj.com').replace(/\/+$/, '')}/api/auth/wechat/callback`;
  const callbackUrl = process.env.WECHAT_CALLBACK_URL || defaultCallback;
  return { appId: appId.trim(), appSecret: appSecret.trim(), callbackUrl: callbackUrl.trim() };
}

function sanitizeReturnTo(raw: string | null | undefined): string {
  const trimmed = (raw || '/').trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//')) return '/';
  return trimmed;
}

export async function handleWechatAuthorizeRequest(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const mode = url.searchParams.get('mode') === 'mp' ? 'mp' : 'open';
  const returnTo = sanitizeReturnTo(url.searchParams.get('returnTo'));
  const { appId, callbackUrl } = getWechatAppConfig(mode);

  if (!appId) {
    return jsonNoStore({
      ok: true,
      configured: false,
      devSimulatorAllowed: isDevSimulatorAllowed(),
      mode,
      message: '微信开放平台 AppID 尚未配置，请使用「邮箱账号」注册或登录',
    });
  }

  const statePayload = {
    nonce: crypto.randomBytes(8).toString('hex'),
    mode,
    returnTo,
    ts: Date.now(),
  };
  const state = base64UrlEncode(JSON.stringify(statePayload));
  const params = new URLSearchParams({
    appid: appId,
    redirect_uri: callbackUrl,
    response_type: 'code',
    scope: mode === 'mp' ? 'snsapi_userinfo' : 'snsapi_login',
    state,
  });
  const baseUrl =
    mode === 'mp'
      ? 'https://open.weixin.qq.com/connect/oauth2/authorize'
      : 'https://open.weixin.qq.com/connect/qrconnect';

  return jsonNoStore({
    ok: true,
    configured: true,
    mode,
    state,
    authorizeUrl: `${baseUrl}?${params.toString()}#wechat_redirect`,
  });
}

async function upsertOrLinkWechatMember(params: {
  req: Request;
  pool: PgPoolLike;
  openId: string;
  unionId?: string;
  nickname: string;
  avatarUrl: string;
}): Promise<{ memberRow: MemberRow; error?: string; status?: number }> {
  const { req, pool, openId, unionId, nickname, avatarUrl } = params;
  const currentAuth = await getAuthenticatedMember(req);

  const existingWx = await pool.query<MemberRow>(
    'SELECT * FROM site_members WHERE wechat_openid = $1 LIMIT 1',
    [openId],
  );

  // If already logged in via ap_member_session, link WeChat to current account
  if (currentAuth) {
    if (existingWx.rows[0] && existingWx.rows[0].id !== currentAuth.member.id) {
      return {
        memberRow: currentAuth.rawMember,
        error: '该微信已绑定其他账号',
        status: 409,
      };
    }
    const updated = await pool.query<MemberRow>(
      `UPDATE site_members
       SET wechat_openid = $2,
           wechat_unionid = COALESCE($3, wechat_unionid),
           avatar_url = COALESCE(NULLIF(avatar_url, ''), NULLIF($4, '')),
           updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [currentAuth.member.id, openId, unionId || null, avatarUrl],
    );
    return { memberRow: updated.rows[0] ?? currentAuth.rawMember };
  }

  if (existingWx.rows[0]) {
    const updated = await pool.query<MemberRow>(
      `UPDATE site_members
       SET wechat_unionid = COALESCE($2, wechat_unionid),
           avatar_url = COALESCE(NULLIF($3, ''), avatar_url),
           updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [existingWx.rows[0].id, unionId || null, avatarUrl],
    );
    return { memberRow: updated.rows[0] ?? existingWx.rows[0] };
  }

  const memberId = crypto.randomUUID();
  const displayName = sanitizeDisplayName(nickname || `微信用户_${openId.slice(-4)}`);
  const unsubscribeToken = generateUnsubscribeToken();
  const created = await pool.query<MemberRow>(
    `INSERT INTO site_members (
       id, wechat_openid, wechat_unionid, display_name, avatar_url, marketing_subscribed, unsubscribe_token
     )
     VALUES ($1, $2, $3, $4, $5, TRUE, $6)
     RETURNING *`,
    [memberId, openId, unionId || null, displayName, avatarUrl || null, unsubscribeToken],
  );
  return { memberRow: created.rows[0] };
}

export async function handleWechatCallbackRequest(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const code = url.searchParams.get('code');
  const stateRaw = url.searchParams.get('state') || '';
  let mode: 'open' | 'mp' = url.searchParams.get('mode') === 'mp' ? 'mp' : 'open';
  let returnTo = '/';

  if (stateRaw) {
    try {
      const parsed = JSON.parse(base64UrlDecode(stateRaw).toString('utf8')) as {
        mode?: string;
        returnTo?: string;
      };
      if (parsed.mode === 'mp') mode = 'mp';
      if (parsed.returnTo) returnTo = sanitizeReturnTo(parsed.returnTo);
    } catch {
      // Ignore malformed state
    }
  }

  if (!code) {
    return jsonNoStore({ ok: false, error: 'Missing OAuth authorization code' }, 400);
  }

  const { appId, appSecret } = getWechatAppConfig(mode);
  if (!appId || !appSecret) {
    return jsonNoStore({ ok: false, error: 'WeChat OAuth credentials are not configured' }, 503);
  }

  const tokenParams = new URLSearchParams({
    appid: appId,
    secret: appSecret,
    code,
    grant_type: 'authorization_code',
  });
  const tokenRes = await fetch(
    `https://api.weixin.qq.com/sns/oauth2/access_token?${tokenParams.toString()}`,
  );
  const tokenJson = (await tokenRes.json()) as {
    access_token?: string;
    openid?: string;
    unionid?: string;
    errcode?: number;
    errmsg?: string;
  };
  if (!tokenJson.access_token || !tokenJson.openid) {
    return jsonNoStore(
      { ok: false, error: tokenJson.errmsg || 'WeChat token exchange failed' },
      400,
    );
  }

  const profileParams = new URLSearchParams({
    access_token: tokenJson.access_token,
    openid: tokenJson.openid,
    lang: 'zh_CN',
  });
  const profileRes = await fetch(
    `https://api.weixin.qq.com/sns/userinfo?${profileParams.toString()}`,
  );
  const profile = (await profileRes.json()) as {
    openid?: string;
    unionid?: string;
    nickname?: string;
    headimgurl?: string;
  };

  const openId = profile.openid || tokenJson.openid;
  const nickname = profile.nickname || `微信用户_${openId.slice(-4)}`;
  const avatarUrl = profile.headimgurl || '';

  const { pool } = await getPayloadAndPool();
  const linked = await upsertOrLinkWechatMember({
    req,
    pool,
    openId,
    unionId: profile.unionid || tokenJson.unionid,
    nickname,
    avatarUrl,
  });

  if (linked.error) {
    return jsonNoStore({ ok: false, error: linked.error }, linked.status || 409);
  }

  const { rawToken, maxAgeSec } = await createMemberSession({
    pool,
    memberId: linked.memberRow.id,
    req,
    remember: true,
  });

  const redirectBase = (process.env.WEB_PUBLIC_URL || 'https://appcpj.com').replace(/\/+$/, '');
  const redirectTarget = new URL(returnTo, redirectBase);
  const headers = new Headers({
    Location: redirectTarget.toString(),
    'Cache-Control': 'no-store',
  });
  headers.append(
    'Set-Cookie',
    buildMemberSessionCookie(rawToken, maxAgeSec, isHttpsRequest(req)),
  );
  return new Response(null, { status: 302, headers });
}

export async function handleWechatDevSimulateRequest(req: Request): Promise<Response> {
  // CRITICAL: NEVER allow dev simulator bypass in production
  if (!isDevSimulatorAllowed()) {
    return jsonNoStore(
      { ok: false, error: '生产环境禁止模拟微信登录，请使用邮箱账号登录' },
      403,
    );
  }

  const ctx = isAllowedRequestContext(req.headers);
  if (!ctx.ok) {
    return jsonNoStore({ ok: false, error: ctx.reason || 'Forbidden' }, 403);
  }

  const { pool } = await getPayloadAndPool();
  const linked = await upsertOrLinkWechatMember({
    req,
    pool,
    openId: 'wx_dev_openid_8848',
    nickname: '极客体验官',
    avatarUrl: '',
  });
  if (linked.error) {
    return jsonNoStore({ ok: false, error: linked.error }, linked.status || 409);
  }

  const { rawToken, maxAgeSec } = await createMemberSession({
    pool,
    memberId: linked.memberRow.id,
    req,
    remember: true,
  });

  return jsonNoStore(
    { ok: true, member: toPublicMember(linked.memberRow) },
    200,
    [buildMemberSessionCookie(rawToken, maxAgeSec, isHttpsRequest(req))],
  );
}

export async function handleMeRequest(req: Request): Promise<Response> {
  const auth = await getAuthenticatedMember(req);
  return jsonNoStore({
    ok: true,
    authenticated: Boolean(auth),
    member: auth ? auth.member : null,
    requiresEmailBinding: auth ? memberRequiresEmailBinding(auth.member) : false,
  });
}

export async function handleProfileUpdateRequest(req: Request): Promise<Response> {
  const ctx = isAllowedRequestContext(req.headers);
  if (!ctx.ok) {
    return jsonNoStore({ ok: false, error: ctx.reason || 'Forbidden' }, 403);
  }

  const auth = await getAuthenticatedMember(req);
  if (!auth) {
    return jsonNoStore({ ok: false, error: '请先登录' }, 401);
  }

  let body: { displayName?: unknown; bio?: unknown; marketingSubscribed?: unknown };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return jsonNoStore({ ok: false, error: '请求格式不正确' }, 400);
  }

  const displayName = sanitizeDisplayName(
    typeof body.displayName === 'string' ? body.displayName : auth.member.displayName,
    auth.member.email,
  );
  const bio = sanitizeBio(typeof body.bio === 'string' ? body.bio : auth.member.bio);
  const marketingSubscribed =
    typeof body.marketingSubscribed === 'boolean'
      ? body.marketingSubscribed
      : auth.member.marketingSubscribed;

  const { pool } = await getPayloadAndPool();
  const updated = await pool.query<MemberRow>(
    `UPDATE site_members
     SET display_name = $2,
         bio = $3,
         marketing_subscribed = $4,
         updated_at = NOW()
     WHERE id = $1
     RETURNING *`,
    [auth.member.id, displayName, bio, marketingSubscribed],
  );

  return jsonNoStore({
    ok: true,
    member: toPublicMember(updated.rows[0] ?? auth.rawMember),
  });
}

export async function handlePasswordUpdateRequest(req: Request): Promise<Response> {
  const ctx = isAllowedRequestContext(req.headers);
  if (!ctx.ok) {
    return jsonNoStore({ ok: false, error: ctx.reason || 'Forbidden' }, 403);
  }

  const auth = await getAuthenticatedMember(req);
  if (!auth) {
    return jsonNoStore({ ok: false, error: '请先登录' }, 401);
  }

  let body: { currentPassword?: unknown; newPassword?: unknown; bindEmail?: unknown };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return jsonNoStore({ ok: false, error: '请求格式不正确' }, 400);
  }

  const currentPassword = typeof body.currentPassword === 'string' ? body.currentPassword : '';
  const newPassword = typeof body.newPassword === 'string' ? body.newPassword : '';
  const bindEmailRaw = typeof body.bindEmail === 'string' ? normalizeEmail(body.bindEmail) : '';

  const pwCheck = validatePassword(newPassword);
  if (!pwCheck.ok) {
    return jsonNoStore({ ok: false, error: pwCheck.error || '新密码格式不符合要求' }, 400);
  }

  const { pool } = await getPayloadAndPool();

  if (auth.member.hasPassword) {
    const validCurrent = await verifyPassword(currentPassword, auth.rawMember.password_hash);
    if (!validCurrent) {
      return jsonNoStore({ ok: false, error: '当前密码不正确' }, 400);
    }
  }

  let emailToSet = auth.member.email;
  if (!auth.member.email && bindEmailRaw) {
    if (!isValidEmail(bindEmailRaw)) {
      return jsonNoStore({ ok: false, error: '请输入有效的绑定邮箱地址' }, 400);
    }
    const dup = await pool.query<{ id: string }>(
      'SELECT id FROM site_members WHERE email = $1 AND id <> $2 LIMIT 1',
      [bindEmailRaw, auth.member.id],
    );
    if (dup.rows.length > 0) {
      return jsonNoStore({ ok: false, error: '该邮箱已被其他账号使用' }, 409);
    }
    emailToSet = bindEmailRaw;
  }

  const nextHash = await hashPassword(newPassword);
  const updated = await pool.query<MemberRow>(
    `UPDATE site_members
     SET email = COALESCE($2, email),
         password_hash = $3,
         updated_at = NOW()
     WHERE id = $1
     RETURNING *`,
    [auth.member.id, emailToSet, nextHash],
  );

  // Revoke other sessions on password change while preserving current session
  await pool.query('DELETE FROM site_sessions WHERE member_id = $1 AND id <> $2', [
    auth.member.id,
    auth.sessionId,
  ]);

  return jsonNoStore({
    ok: true,
    member: toPublicMember(updated.rows[0] ?? auth.rawMember),
  });
}

async function resolveCatalogTitles(
  payload: Payload,
): Promise<Map<string, { title: string; url: string; type: 'app' | 'tutorial' }>> {
  const map = new Map<string, { title: string; url: string; type: 'app' | 'tutorial' }>();

  for (const target of ['cn', 'global'] as const) {
    const dataset = getSeedDataset(target);
    for (const app of dataset.apps) {
      const key = `app:${app.slug}`;
      if (!map.has(key)) {
        map.set(key, {
          title: `${app.name}：${app.subtitle}`,
          url: `/app/${app.slug}/`,
          type: 'app',
        });
      }
    }
    for (const series of dataset.tutorialSeries) {
      for (const ep of series.episodes) {
        const key = `tutorial:${series.slug}/${ep.slug}`;
        if (!map.has(key)) {
          map.set(key, {
            title: `${ep.title} · ${series.title}`,
            url: `/tutorials/${series.slug}/${ep.slug}/`,
            type: 'tutorial',
          });
        }
      }
    }
  }

  try {
    const appsRes = await payload.find({ collection: 'apps', limit: 500, depth: 0 });
    for (const doc of appsRes.docs as Array<{
      slug?: unknown;
      name?: unknown;
      subtitle?: unknown;
    }>) {
      if (typeof doc.slug === 'string' && typeof doc.name === 'string') {
        map.set(`app:${doc.slug}`, {
          title:
            typeof doc.subtitle === 'string' && doc.subtitle
              ? `${doc.name}：${doc.subtitle}`
              : doc.name,
          url: `/app/${doc.slug}/`,
          type: 'app',
        });
      }
    }
  } catch {
    // Seed titles remain available
  }

  try {
    const seriesRes = await payload.find({ collection: 'tutorial-series', limit: 100, depth: 0 });
    for (const doc of seriesRes.docs as Array<{
      slug?: unknown;
      title?: unknown;
      episodes?: Array<{ slug?: unknown; title?: unknown }>;
    }>) {
      if (typeof doc.slug !== 'string' || !Array.isArray(doc.episodes)) continue;
      for (const ep of doc.episodes) {
        if (typeof ep.slug === 'string' && typeof ep.title === 'string') {
          map.set(`tutorial:${doc.slug}/${ep.slug}`, {
            title:
              typeof doc.title === 'string' && doc.title
                ? `${ep.title} · ${doc.title}`
                : ep.title,
            url: `/tutorials/${doc.slug}/${ep.slug}/`,
            type: 'tutorial',
          });
        }
      }
    }
  } catch {
    // Seed titles remain available
  }

  return map;
}

function getMemberSubmitterIdentifiers(member: MemberRow): string[] {
  return Array.from(
    new Set(
      [`member:${member.id}`, member.id, member.email, member.wechat_openid].filter(
        (v): v is string => Boolean(v && v.trim()),
      ),
    ),
  );
}

export async function handleActivityRequest(req: Request): Promise<Response> {
  const auth = await getAuthenticatedMember(req);
  if (!auth) {
    return jsonNoStore({ ok: false, error: '请先登录' }, 401);
  }

  const { payload, pool } = await getPayloadAndPool();
  const actor = memberActorHash(auth.member.id);
  const catalog = await resolveCatalogTitles(payload);

  // 1. Liked articles
  let likedKeys: Array<{
    targetKey: string;
    title: string;
    url: string;
    type: 'app' | 'tutorial';
    createdAt: string;
  }> = [];

  try {
    const likesRes = await pool.query<{ target_key: string; created_at: string | Date }>(
      `SELECT target_key, created_at
       FROM article_likes
       WHERE actor_hash = $1
       ORDER BY created_at DESC
       LIMIT 50`,
      [actor],
    );
    likedKeys = likesRes.rows.map((row) => {
      const meta = catalog.get(row.target_key);
      const isTut = row.target_key.startsWith('tutorial:');
      const fallbackUrl = isTut
        ? `/tutorials/${row.target_key.slice('tutorial:'.length)}/`
        : `/app/${row.target_key.slice('app:'.length)}/`;
      return {
        targetKey: row.target_key,
        title: meta?.title || row.target_key,
        url: meta?.url || fallbackUrl,
        type: meta?.type || (isTut ? 'tutorial' : 'app'),
        createdAt:
          row.created_at instanceof Date ? row.created_at.toISOString() : String(row.created_at),
      };
    });
  } catch {
    // article_likes may not exist yet before first engagement call
    likedKeys = [];
  }

  // 2. Product submissions
  let submissions: Array<{
    id: string | number;
    appName: string;
    tagline: string;
    officialUrl: string;
    platforms: string[];
    submitterRole: string;
    status: string;
    createdAt: string;
  }> = [];

  try {
    const identifiers = getMemberSubmitterIdentifiers(auth.rawMember);
    const subsRes = await payload.find({
      collection: 'product-submissions',
      where: {
        submitterWechatOpenId: { in: identifiers },
      },
      sort: '-createdAt',
      limit: 50,
      depth: 0,
    });
    submissions = (
      subsRes.docs as Array<{
        id: string | number;
        appName?: string;
        tagline?: string;
        officialUrl?: string;
        platforms?: string[];
        submitterRole?: string;
        status?: string;
        createdAt?: string;
      }>
    ).map((doc) => ({
      id: doc.id,
      appName: doc.appName || '',
      tagline: doc.tagline || '',
      officialUrl: doc.officialUrl || '',
      platforms: Array.isArray(doc.platforms) ? doc.platforms : [],
      submitterRole: doc.submitterRole || 'user_recommend',
      status: doc.status || 'pending_review',
      createdAt: doc.createdAt || '',
    }));
  } catch {
    submissions = [];
  }

  // 3. Active sessions
  const sessionsRes = await pool.query<{
    id: string;
    user_agent: string | null;
    ip_subnet: string | null;
    created_at: string | Date;
    expires_at: string | Date;
  }>(
    `SELECT id, user_agent, ip_subnet, created_at, expires_at
     FROM site_sessions
     WHERE member_id = $1 AND expires_at > NOW()
     ORDER BY created_at DESC
     LIMIT 20`,
    [auth.member.id],
  );

  const sessions = sessionsRes.rows.map((s) => ({
    id: s.id,
    userAgent: s.user_agent || 'Unknown device',
    ipSubnet: s.ip_subnet || '',
    createdAt: s.created_at instanceof Date ? s.created_at.toISOString() : String(s.created_at),
    isCurrent: s.id === auth.sessionId,
  }));

  return jsonNoStore({
    ok: true,
    likedKeys,
    submissions,
    sessions,
  });
}

export async function handleLogoutRequest(req: Request): Promise<Response> {
  let revokeAll = false;
  let keepCurrent = false;
  try {
    const body = (await req.json()) as { revokeAll?: unknown; keepCurrent?: unknown };
    revokeAll = body?.revokeAll === true;
    keepCurrent = body?.keepCurrent === true;
  } catch {
    // Empty body is valid for standard logout
  }

  const auth = await getAuthenticatedMember(req);
  if (auth) {
    const { pool } = await getPayloadAndPool();
    if (revokeAll && keepCurrent) {
      await pool.query('DELETE FROM site_sessions WHERE member_id = $1 AND id <> $2', [
        auth.member.id,
        auth.sessionId,
      ]);
      return jsonNoStore({ ok: true, revokedOthers: true });
    }
    if (revokeAll) {
      await pool.query('DELETE FROM site_sessions WHERE member_id = $1', [auth.member.id]);
    } else {
      await pool.query('DELETE FROM site_sessions WHERE id = $1', [auth.sessionId]);
    }
  }

  const https = isHttpsRequest(req);
  return jsonNoStore({ ok: true }, 200, [
    buildClearCookieHeader(MEMBER_SESSION_COOKIE, https),
    buildClearCookieHeader('app_picks_wx_session', https),
    buildClearCookieHeader('ap_wx_session', https),
  ]);
}

export async function handleSubmissionsGetRequest(req: Request): Promise<Response> {
  const auth = await getAuthenticatedMember(req);
  if (!auth) {
    return jsonNoStore({ ok: false, error: '请先登录' }, 401);
  }

  const { payload } = await getPayloadAndPool();
  const identifiers = getMemberSubmitterIdentifiers(auth.rawMember);
  const res = await payload.find({
    collection: 'product-submissions',
    where: {
      submitterWechatOpenId: { in: identifiers },
    },
    sort: '-createdAt',
    limit: 50,
    depth: 0,
  });

  return jsonNoStore({
    ok: true,
    submissions: res.docs,
  });
}

export async function handleSubmissionsPostRequest(req: Request): Promise<Response> {
  const ctx = isAllowedRequestContext(req.headers);
  if (!ctx.ok) {
    return jsonNoStore({ ok: false, error: ctx.reason || 'Forbidden' }, 403);
  }

  const auth = await getAuthenticatedMember(req);
  if (!auth) {
    return jsonNoStore({ ok: false, error: '请先登录后再提交产品推荐' }, 401);
  }
  if (memberRequiresEmailBinding(auth.member)) {
    return jsonNoStore(
      {
        ok: false,
        code: 'EMAIL_BINDING_REQUIRED',
        error: '请先绑定并验证您的常用邮箱后再提交产品推荐',
      },
      403,
    );
  }

  let body: {
    appName?: unknown;
    tagline?: unknown;
    officialUrl?: unknown;
    submitterRole?: unknown;
    platforms?: unknown;
    categorySlug?: unknown;
    pricingModel?: unknown;
    highlights?: unknown;
    screenshotUrls?: unknown;
    videoUrl?: unknown;
  };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return jsonNoStore({ ok: false, error: '请求格式不正确' }, 400);
  }

  const appName = typeof body.appName === 'string' ? body.appName.trim().slice(0, 80) : '';
  const tagline = typeof body.tagline === 'string' ? body.tagline.trim().slice(0, 160) : '';
  const officialUrl =
    typeof body.officialUrl === 'string' ? body.officialUrl.trim().slice(0, 300) : '';
  const highlights =
    typeof body.highlights === 'string' ? body.highlights.trim().slice(0, 2000) : '';
  const categorySlug =
    typeof body.categorySlug === 'string' && body.categorySlug.trim()
      ? body.categorySlug.trim().slice(0, 60)
      : 'utilities';
  const submitterRole =
    body.submitterRole === 'official_developer' ? 'official_developer' : 'user_recommend';
  const validPricing = new Set(['open-source', 'free', 'freemium', 'paid']);
  const pricingModel =
    typeof body.pricingModel === 'string' && validPricing.has(body.pricingModel)
      ? (body.pricingModel as 'open-source' | 'free' | 'freemium' | 'paid')
      : 'open-source';
  const validOs = new Set(['windows', 'macos', 'ios', 'android', 'linux']);
  const platforms = Array.isArray(body.platforms)
    ? body.platforms.filter((p): p is string => typeof p === 'string' && validOs.has(p))
    : [];

  if (!appName || !tagline || !officialUrl || !highlights || platforms.length === 0) {
    return jsonNoStore({ ok: false, error: '请完整填写必填项并至少选择一个平台' }, 400);
  }

  const screenshotUrls = Array.isArray(body.screenshotUrls)
    ? body.screenshotUrls
        .map((item) => {
          if (typeof item === 'string' && item.trim()) return { url: item.trim() };
          if (item && typeof item === 'object' && typeof (item as { url?: unknown }).url === 'string') {
            const u = ((item as { url: string }).url || '').trim();
            return u ? { url: u } : null;
          }
          return null;
        })
        .filter((x): x is { url: string } => Boolean(x))
        .slice(0, 6)
    : [];

  const videoUrl =
    typeof body.videoUrl === 'string' && body.videoUrl.trim()
      ? body.videoUrl.trim().slice(0, 300)
      : undefined;

  const { payload } = await getPayloadAndPool();
  const created = await payload.create({
    collection: 'product-submissions',
    data: {
      appName,
      tagline,
      officialUrl,
      submitterRole,
      platforms,
      categorySlug,
      pricingModel,
      highlights,
      screenshotUrls,
      videoUrl,
      submitterWechatOpenId: auth.rawMember.wechat_openid || `member:${auth.member.id}`,
      submitterNickname: auth.member.displayName,
      status: 'pending_review',
    },
  });

  return jsonNoStore({ ok: true, submission: created }, 201);
}

// ==============================================================================
// Google OAuth 2.0 + GitHub Dual-Mode OAuth (Web Redirect + Device Flow)
// ==============================================================================

const OAUTH_STATE_COOKIE = 'ap_oauth_state';
const OAUTH_STATE_TTL_SEC = 600;

interface OAuthStatePayload {
  provider: 'google' | 'github';
  nonce: string;
  returnTo: string;
  linkMemberId: string | null;
  origin: string;
  exp: number;
}

interface GithubDeviceTokenPayload {
  deviceCode: string;
  linkMemberId: string | null;
  exp: number;
}

function getOAuthSecret(): string {
  return getWechatSecret();
}

type GoogleRelayPath = '/google/token' | '/google/userinfo';
type GitHubRelayPath = '/github/token' | '/github/device-code' | '/github/user' | '/github/emails';

function getOAuthRelayConfig(): { url: string; secret: string } | null {
  const url = (process.env.OAUTH_RELAY_URL || '').trim().replace(/\/+$/, '');
  const secret = (process.env.OAUTH_RELAY_SECRET || '').trim();
  if (!url || !secret) return null;
  return { url, secret };
}

async function fetchGoogleOAuth(
  directUrl: string,
  relayPath: GoogleRelayPath,
  init: RequestInit = {},
): Promise<Response> {
  const relay = getOAuthRelayConfig();
  const headers = new Headers(init.headers);
  const targetUrl = relay ? `${relay.url}${relayPath}` : directUrl;
  if (relay) {
    headers.set('x-relay-secret', relay.secret);
  }
  return fetch(targetUrl, {
    ...init,
    headers,
    signal: init.signal ?? AbortSignal.timeout(10_000),
  });
}

async function fetchGitHubOAuth(
  directUrl: string,
  relayPath: GitHubRelayPath,
  init: RequestInit = {},
): Promise<Response> {
  const relay = getOAuthRelayConfig();
  try {
    return await fetch(directUrl, {
      ...init,
      headers: new Headers(init.headers),
      signal: init.signal ?? AbortSignal.timeout(5_000),
    });
  } catch (directErr) {
    if (!relay) {
      throw directErr;
    }
    console.warn(
      `[auth/github] direct fetch to ${directUrl} failed, retrying via OAuth relay (${relayPath}):`,
      directErr instanceof Error ? directErr.message : directErr,
    );
    const relayHeaders = new Headers(init.headers);
    relayHeaders.set('x-relay-secret', relay.secret);
    return fetch(`${relay.url}${relayPath}`, {
      ...init,
      headers: relayHeaders,
      signal: init.signal ?? AbortSignal.timeout(10_000),
    });
  }
}

function isAllowedOAuthHost(host: string): boolean {
  const lower = host.trim().toLowerCase();
  if (!lower) return false;
  if (
    lower === 'appcpj.com' ||
    lower === 'www.appcpj.com' ||
    lower === 'localhost:4321' ||
    lower === 'localhost:3001' ||
    lower === '127.0.0.1:4321' ||
    lower === '127.0.0.1:3001'
  ) {
    return true;
  }
  if (/^[a-z0-9-]+\.sealosgzg\.site$/.test(lower)) return true;
  if (/^[a-z0-9-]+\.sealosbja\.site$/.test(lower)) return true;
  return false;
}

function resolveOAuthOrigin(req: Request): string {
  const fwdHost = (req.headers.get('x-forwarded-host') || '').split(',')[0].trim();
  const hostHeader = (req.headers.get('host') || '').split(',')[0].trim();
  const candidateHost = fwdHost || hostHeader;
  const fwdProto = (req.headers.get('x-forwarded-proto') || '').split(',')[0].trim().toLowerCase();

  if (candidateHost && isAllowedOAuthHost(candidateHost)) {
    const isLocal = candidateHost.startsWith('localhost:') || candidateHost.startsWith('127.0.0.1:');
    const proto = isLocal ? (fwdProto === 'https' ? 'https' : 'http') : 'https';
    return `${proto}://${candidateHost}`;
  }

  try {
    const parsed = new URL(req.url);
    if (isAllowedOAuthHost(parsed.host)) {
      return parsed.origin;
    }
  } catch {
    // Fall back to env default
  }

  return (process.env.WEB_PUBLIC_URL || 'https://appcpj.com').replace(/\/+$/, '');
}

function signOAuthState(payload: OAuthStatePayload): string {
  const encoded = base64UrlEncode(JSON.stringify(payload));
  const sig = hmacBase64Url(`oauth_state:${encoded}`, getOAuthSecret());
  return `${encoded}.${sig}`;
}

function verifyOAuthState(token: string | undefined): OAuthStatePayload | null {
  if (!token || typeof token !== 'string') return null;
  const dot = token.indexOf('.');
  if (dot <= 0 || dot !== token.lastIndexOf('.')) return null;

  const encoded = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expectedSig = hmacBase64Url(`oauth_state:${encoded}`, getOAuthSecret());
  if (!safeEqualStrings(sig, expectedSig)) return null;

  try {
    const parsed = JSON.parse(base64UrlDecode(encoded).toString('utf8')) as Partial<OAuthStatePayload>;
    if (
      (parsed.provider !== 'google' && parsed.provider !== 'github') ||
      typeof parsed.nonce !== 'string' ||
      typeof parsed.returnTo !== 'string' ||
      typeof parsed.origin !== 'string' ||
      typeof parsed.exp !== 'number'
    ) {
      return null;
    }
    if (parsed.exp < Date.now()) return null;
    return {
      provider: parsed.provider,
      nonce: parsed.nonce,
      returnTo: sanitizeReturnTo(parsed.returnTo),
      linkMemberId: typeof parsed.linkMemberId === 'string' ? parsed.linkMemberId : null,
      origin: parsed.origin,
      exp: parsed.exp,
    };
  } catch {
    return null;
  }
}

function buildOAuthStateCookie(value: string, isHttps: boolean): string {
  const attrs = [
    `${OAUTH_STATE_COOKIE}=${value}`,
    'HttpOnly',
    'Path=/',
    'SameSite=Lax',
    `Max-Age=${OAUTH_STATE_TTL_SEC}`,
  ];
  if (isHttps) attrs.push('Secure');
  return attrs.join('; ');
}

function deriveAesKey(secret: string): Buffer {
  return crypto.createHash('sha256').update(`github_device_gcm:${secret}`).digest();
}

function encryptDevicePollToken(payload: GithubDeviceTokenPayload): string {
  const secret = getOAuthSecret();
  const key = deriveAesKey(secret);
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const plaintext = Buffer.from(JSON.stringify(payload), 'utf8');
  const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  const authTag = cipher.getAuthTag();
  const body = `${base64UrlEncode(iv)}.${base64UrlEncode(authTag)}.${base64UrlEncode(encrypted)}`;
  const sig = hmacBase64Url(`gh_dev:${body}`, secret);
  return `${body}.${sig}`;
}

function decryptDevicePollToken(token: string | undefined): GithubDeviceTokenPayload | null {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 4) return null;
  const [ivB64, tagB64, encB64, sig] = parts;
  const body = `${ivB64}.${tagB64}.${encB64}`;
  const secret = getOAuthSecret();
  const expectedSig = hmacBase64Url(`gh_dev:${body}`, secret);
  if (!safeEqualStrings(sig, expectedSig)) return null;

  try {
    const key = deriveAesKey(secret);
    const iv = base64UrlDecode(ivB64);
    const authTag = base64UrlDecode(tagB64);
    const ciphertext = base64UrlDecode(encB64);
    const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
    decipher.setAuthTag(authTag);
    const decrypted = Buffer.concat([decipher.update(ciphertext), decipher.final()]).toString('utf8');
    const parsed = JSON.parse(decrypted) as Partial<GithubDeviceTokenPayload>;
    if (typeof parsed.deviceCode !== 'string' || typeof parsed.exp !== 'number') return null;
    if (parsed.exp < Date.now()) return null;
    return {
      deviceCode: parsed.deviceCode,
      linkMemberId: typeof parsed.linkMemberId === 'string' ? parsed.linkMemberId : null,
      exp: parsed.exp,
    };
  } catch {
    return null;
  }
}

function buildOAuthRedirectResponse(params: {
  origin: string;
  returnTo: string;
  error?: string;
  setCookies?: string[];
}): Response {
  const target = new URL(sanitizeReturnTo(params.returnTo), params.origin);
  if (params.error) {
    target.searchParams.set('authError', params.error);
  }
  const headers = new Headers({
    Location: target.toString(),
    'Cache-Control': 'no-store',
  });
  for (const c of params.setCookies || []) {
    headers.append('Set-Cookie', c);
  }
  return new Response(null, { status: 302, headers });
}

async function upsertOrLinkGoogleMember(params: {
  pool: PgPoolLike;
  linkMemberId: string | null;
  sub: string;
  email: string | null;
  emailVerified: boolean;
  displayName: string;
  avatarUrl: string | null;
}): Promise<{ memberRow?: MemberRow; error?: string }> {
  const { pool, linkMemberId, sub, email, emailVerified, displayName, avatarUrl } = params;
  const normalizedEmail = email ? normalizeEmail(email) : null;

  const existingBySub = await pool.query<MemberRow>(
    'SELECT * FROM site_members WHERE google_sub = $1 LIMIT 1',
    [sub],
  );

  // 1. Account binding mode (from /account/)
  if (linkMemberId) {
    if (existingBySub.rows[0] && existingBySub.rows[0].id !== linkMemberId) {
      return { error: '该 Google 账号已绑定其他成员账号' };
    }
    const updated = await pool.query<MemberRow>(
      `UPDATE site_members
       SET google_sub = $2,
           email = COALESCE(email, $3),
           email_verified = CASE WHEN $4 THEN TRUE ELSE email_verified END,
           avatar_url = COALESCE(NULLIF(avatar_url, ''), NULLIF($5, '')),
           updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [linkMemberId, sub, normalizedEmail, Boolean(normalizedEmail && emailVerified), avatarUrl || ''],
    );
    if (!updated.rows[0]) {
      return { error: '当前账号不存在，请重新登录' };
    }
    return { memberRow: updated.rows[0] };
  }

  // 2. Returning Google member
  if (existingBySub.rows[0]) {
    if (existingBySub.rows[0].status !== 'active') {
      return { error: '该账号已被暂停使用' };
    }
    const updated = await pool.query<MemberRow>(
      `UPDATE site_members
       SET avatar_url = COALESCE(NULLIF($2, ''), avatar_url),
           email_verified = CASE WHEN $3 THEN TRUE ELSE email_verified END,
           updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [existingBySub.rows[0].id, avatarUrl || '', Boolean(normalizedEmail && emailVerified)],
    );
    return { memberRow: updated.rows[0] ?? existingBySub.rows[0] };
  }

  // 3. Match existing member by verified email
  if (normalizedEmail && emailVerified) {
    const existingByEmail = await pool.query<MemberRow>(
      'SELECT * FROM site_members WHERE email = $1 LIMIT 1',
      [normalizedEmail],
    );
    if (existingByEmail.rows[0]) {
      if (existingByEmail.rows[0].status !== 'active') {
        return { error: '该账号已被暂停使用' };
      }
      const updated = await pool.query<MemberRow>(
        `UPDATE site_members
         SET google_sub = $2,
             email_verified = TRUE,
             avatar_url = COALESCE(NULLIF(avatar_url, ''), NULLIF($3, '')),
             updated_at = NOW()
         WHERE id = $1
         RETURNING *`,
        [existingByEmail.rows[0].id, sub, avatarUrl || ''],
      );
      return { memberRow: updated.rows[0] ?? existingByEmail.rows[0] };
    }
  }

  // 4. Create new member
  const memberId = crypto.randomUUID();
  const safeName = sanitizeDisplayName(displayName, normalizedEmail);
  const unsubscribeToken = generateUnsubscribeToken();
  const created = await pool.query<MemberRow>(
    `INSERT INTO site_members (
       id, email, email_verified, google_sub, display_name, avatar_url, marketing_subscribed, unsubscribe_token
     )
     VALUES ($1, $2, $3, $4, $5, $6, TRUE, $7)
     RETURNING *`,
    [
      memberId,
      normalizedEmail,
      Boolean(normalizedEmail && emailVerified),
      sub,
      safeName,
      avatarUrl || null,
      unsubscribeToken,
    ],
  );
  return { memberRow: created.rows[0] };
}

async function upsertOrLinkGithubMember(params: {
  pool: PgPoolLike;
  linkMemberId: string | null;
  githubId: string;
  githubLogin: string;
  email: string | null;
  emailVerified: boolean;
  displayName: string;
  avatarUrl: string | null;
}): Promise<{ memberRow?: MemberRow; error?: string }> {
  const { pool, linkMemberId, githubId, githubLogin, email, emailVerified, displayName, avatarUrl } = params;
  const rawNormalized = email ? normalizeEmail(email) : null;
  const hasRealVerifiedEmail = Boolean(
    rawNormalized && emailVerified && !isSyntheticNoReplyEmail(rawNormalized),
  );
  const normalizedEmail = hasRealVerifiedEmail ? rawNormalized : null;
  const effectiveEmailVerified = hasRealVerifiedEmail;

  const existingByGh = await pool.query<MemberRow>(
    'SELECT * FROM site_members WHERE github_id = $1 LIMIT 1',
    [githubId],
  );

  // 1. Account binding mode
  if (linkMemberId) {
    if (existingByGh.rows[0] && existingByGh.rows[0].id !== linkMemberId) {
      return { error: '该 GitHub 账号已绑定其他成员账号' };
    }
    const updated = await pool.query<MemberRow>(
      `UPDATE site_members
       SET github_id = $2,
           github_login = $3,
           email = COALESCE(email, $4),
           email_verified = CASE WHEN $5 THEN TRUE ELSE email_verified END,
           avatar_url = COALESCE(NULLIF(avatar_url, ''), NULLIF($6, '')),
           updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [
        linkMemberId,
        githubId,
        githubLogin,
        normalizedEmail,
        effectiveEmailVerified,
        avatarUrl || '',
      ],
    );
    if (!updated.rows[0]) {
      return { error: '当前账号不存在，请重新登录' };
    }
    return { memberRow: updated.rows[0] };
  }

  // 2. Returning GitHub member
  if (existingByGh.rows[0]) {
    if (existingByGh.rows[0].status !== 'active') {
      return { error: '该账号已被暂停使用' };
    }
    const updated = await pool.query<MemberRow>(
      `UPDATE site_members
       SET github_login = $2,
           avatar_url = COALESCE(NULLIF($3, ''), avatar_url),
           updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [existingByGh.rows[0].id, githubLogin, avatarUrl || ''],
    );
    return { memberRow: updated.rows[0] ?? existingByGh.rows[0] };
  }

  // 3. Match existing member by verified email
  if (normalizedEmail && effectiveEmailVerified) {
    const existingByEmail = await pool.query<MemberRow>(
      'SELECT * FROM site_members WHERE email = $1 LIMIT 1',
      [normalizedEmail],
    );
    if (existingByEmail.rows[0]) {
      if (existingByEmail.rows[0].status !== 'active') {
        return { error: '该账号已被暂停使用' };
      }
      const updated = await pool.query<MemberRow>(
        `UPDATE site_members
         SET github_id = $2,
             github_login = $3,
             email_verified = TRUE,
             avatar_url = COALESCE(NULLIF(avatar_url, ''), NULLIF($4, '')),
             updated_at = NOW()
         WHERE id = $1
         RETURNING *`,
        [existingByEmail.rows[0].id, githubId, githubLogin, avatarUrl || ''],
      );
      return { memberRow: updated.rows[0] ?? existingByEmail.rows[0] };
    }
  }

  // 4. Create new member
  const memberId = crypto.randomUUID();
  const safeName = sanitizeDisplayName(displayName || githubLogin, normalizedEmail);
  const unsubscribeToken = generateUnsubscribeToken();
  const created = await pool.query<MemberRow>(
    `INSERT INTO site_members (
       id, email, email_verified, github_id, github_login, display_name, avatar_url,
       marketing_subscribed, unsubscribe_token
     )
     VALUES ($1, $2, $3, $4, $5, $6, $7, TRUE, $8)
     RETURNING *`,
    [
      memberId,
      normalizedEmail,
      effectiveEmailVerified,
      githubId,
      githubLogin,
      safeName,
      avatarUrl || null,
      unsubscribeToken,
    ],
  );
  return { memberRow: created.rows[0] };
}

async function fetchGithubUserProfile(accessToken: string): Promise<{
  id: string;
  login: string;
  name: string;
  avatarUrl: string | null;
  email: string | null;
  emailVerified: boolean;
} | null> {
  const headers = {
    Authorization: `Bearer ${accessToken}`,
    Accept: 'application/vnd.github+json',
    'User-Agent': 'appcpj-auth/1.0',
  };

  let userRes: Response;
  try {
    userRes = await fetchGitHubOAuth('https://api.github.com/user', '/github/user', { headers });
  } catch (err) {
    console.error('[auth/github] fetch /user failed:', err);
    return null;
  }
  if (!userRes.ok) {
    console.error('[auth/github] /user returned non-OK:', { status: userRes.status });
    return null;
  }
  const ghUser = (await userRes.json()) as {
    id?: number | string;
    login?: string;
    name?: string | null;
    avatar_url?: string | null;
    email?: string | null;
  };
  if (!ghUser.id || !ghUser.login) return null;

  // Never trust unverified or synthetic @users.noreply.github.com addresses
  let email: string | null = null;
  let emailVerified = false;

  try {
    const emailRes = await fetchGitHubOAuth('https://api.github.com/user/emails', '/github/emails', {
      headers,
    });
    if (emailRes.ok) {
      const emails = (await emailRes.json()) as Array<{
        email?: string;
        primary?: boolean;
        verified?: boolean;
      }>;
      if (Array.isArray(emails)) {
        const primaryVerified = emails.find(
          (e) => e.primary && e.verified && e.email && !isSyntheticNoReplyEmail(e.email),
        );
        const anyVerified = emails.find(
          (e) => e.verified && e.email && !isSyntheticNoReplyEmail(e.email),
        );
        if (primaryVerified?.email) {
          email = primaryVerified.email;
          emailVerified = true;
        } else if (anyVerified?.email) {
          email = anyVerified.email;
          emailVerified = true;
        }
      }
    }
  } catch {
    // Leave email null so post-OAuth email binding prompt collects a real verified email
  }

  return {
    id: String(ghUser.id),
    login: ghUser.login,
    name: (ghUser.name || ghUser.login).trim(),
    avatarUrl: ghUser.avatar_url || null,
    email,
    emailVerified,
  };
}

export async function handleGoogleStartRequest(req: Request): Promise<Response> {
  const clientId = (process.env.GOOGLE_CLIENT_ID || '').trim();
  const clientSecret = (process.env.GOOGLE_CLIENT_SECRET || '').trim();
  const origin = resolveOAuthOrigin(req);
  const url = new URL(req.url);
  const returnTo = sanitizeReturnTo(url.searchParams.get('returnTo'));

  if (!clientId || !clientSecret) {
    return buildOAuthRedirectResponse({
      origin,
      returnTo,
      error: 'Google 登录尚未配置',
    });
  }

  const currentAuth = await getAuthenticatedMember(req);
  const isBind = url.searchParams.get('bind') === '1' && Boolean(currentAuth);

  const statePayload: OAuthStatePayload = {
    provider: 'google',
    nonce: crypto.randomBytes(16).toString('hex'),
    returnTo,
    linkMemberId: isBind && currentAuth ? currentAuth.member.id : null,
    origin,
    exp: Date.now() + OAUTH_STATE_TTL_SEC * 1000,
  };
  const signedState = signOAuthState(statePayload);
  const redirectUri = `${origin}/api/auth/google/callback`;

  const googleParams = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: 'openid email profile',
    state: statePayload.nonce,
    prompt: 'select_account',
  });

  const headers = new Headers({
    Location: `https://accounts.google.com/o/oauth2/v2/auth?${googleParams.toString()}`,
    'Cache-Control': 'no-store',
  });
  headers.append('Set-Cookie', buildOAuthStateCookie(signedState, isHttpsRequest(req)));
  return new Response(null, { status: 302, headers });
}

export async function handleGoogleCallbackRequest(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const code = url.searchParams.get('code');
  const stateNonce = url.searchParams.get('state') || '';
  const oauthErr = url.searchParams.get('error');
  const https = isHttpsRequest(req);
  const clearStateCookie = buildClearCookieHeader(OAUTH_STATE_COOKIE, https);

  const cookies = parseCookies(req.headers.get('cookie'));
  const parsedState = verifyOAuthState(cookies[OAUTH_STATE_COOKIE]);
  const fallbackOrigin = resolveOAuthOrigin(req);

  if (!parsedState || parsedState.provider !== 'google' || !safeEqualStrings(parsedState.nonce, stateNonce)) {
    return buildOAuthRedirectResponse({
      origin: parsedState?.origin || fallbackOrigin,
      returnTo: parsedState?.returnTo || '/',
      error: 'Google 授权状态校验失败，请重试',
      setCookies: [clearStateCookie],
    });
  }

  if (oauthErr || !code) {
    return buildOAuthRedirectResponse({
      origin: parsedState.origin,
      returnTo: parsedState.returnTo,
      error: oauthErr === 'access_denied' ? '已取消 Google 登录' : 'Google 授权失败，请重试',
      setCookies: [clearStateCookie],
    });
  }

  const clientId = (process.env.GOOGLE_CLIENT_ID || '').trim();
  const clientSecret = (process.env.GOOGLE_CLIENT_SECRET || '').trim();
  if (!clientId || !clientSecret) {
    return buildOAuthRedirectResponse({
      origin: parsedState.origin,
      returnTo: parsedState.returnTo,
      error: 'Google OAuth 凭据未配置',
      setCookies: [clearStateCookie],
    });
  }

  const redirectUri = `${parsedState.origin}/api/auth/google/callback`;
  const viaRelay = Boolean(getOAuthRelayConfig());

  let tokenRes: Response;
  try {
    tokenRes = await fetchGoogleOAuth('https://oauth2.googleapis.com/token', '/google/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
      }),
    });
  } catch (err) {
    console.error('[auth/google/callback] token exchange network error:', { viaRelay, err });
    return buildOAuthRedirectResponse({
      origin: parsedState.origin,
      returnTo: parsedState.returnTo,
      error: 'Google 授权服务连接超时，请稍后重试',
      setCookies: [clearStateCookie],
    });
  }

  const tokenJson = (await tokenRes.json().catch(() => ({}))) as {
    access_token?: string;
    error?: string;
    error_description?: string;
  };
  if (!tokenRes.ok || !tokenJson.access_token) {
    console.error('[auth/google/callback] token exchange failed:', {
      status: tokenRes.status,
      error: tokenJson.error,
      errorDescription: tokenJson.error_description,
      viaRelay,
    });
    return buildOAuthRedirectResponse({
      origin: parsedState.origin,
      returnTo: parsedState.returnTo,
      error: tokenJson.error_description || 'Google Token 交换失败',
      setCookies: [clearStateCookie],
    });
  }

  let profileRes: Response;
  try {
    profileRes = await fetchGoogleOAuth(
      'https://openidconnect.googleapis.com/v1/userinfo',
      '/google/userinfo',
      {
        headers: { Authorization: `Bearer ${tokenJson.access_token}` },
      },
    );
  } catch (err) {
    console.error('[auth/google/callback] userinfo network error:', { viaRelay, err });
    return buildOAuthRedirectResponse({
      origin: parsedState.origin,
      returnTo: parsedState.returnTo,
      error: '无法连接 Google 获取用户资料，请稍后重试',
      setCookies: [clearStateCookie],
    });
  }

  const profile = (await profileRes.json().catch(() => ({}))) as {
    sub?: string;
    email?: string;
    email_verified?: boolean;
    name?: string;
    picture?: string;
  };
  if (!profileRes.ok || !profile.sub) {
    console.error('[auth/google/callback] userinfo failed:', {
      status: profileRes.status,
      viaRelay,
    });
    return buildOAuthRedirectResponse({
      origin: parsedState.origin,
      returnTo: parsedState.returnTo,
      error: '无法读取 Google 用户资料',
      setCookies: [clearStateCookie],
    });
  }

  if (!profile.email || profile.email_verified !== true) {
    console.error('[auth/google/callback] google account missing verified email:', {
      hasEmail: Boolean(profile.email),
      emailVerified: profile.email_verified,
    });
    return buildOAuthRedirectResponse({
      origin: parsedState.origin,
      returnTo: parsedState.returnTo,
      error: '该 Google 账号尚未验证邮箱，请先在 Google 验证邮箱后重试',
      setCookies: [clearStateCookie],
    });
  }

  try {
    const { pool } = await getPayloadAndPool();
    const upserted = await upsertOrLinkGoogleMember({
      pool,
      linkMemberId: parsedState.linkMemberId,
      sub: profile.sub,
      email: profile.email || null,
      emailVerified: Boolean(profile.email_verified),
      displayName: profile.name || '',
      avatarUrl: profile.picture || null,
    });

    if (upserted.error || !upserted.memberRow) {
      return buildOAuthRedirectResponse({
        origin: parsedState.origin,
        returnTo: parsedState.returnTo,
        error: upserted.error || 'Google 登录失败',
        setCookies: [clearStateCookie],
      });
    }

    const { rawToken, maxAgeSec } = await createMemberSession({
      pool,
      memberId: upserted.memberRow.id,
      req,
      remember: true,
    });

    return buildOAuthRedirectResponse({
      origin: parsedState.origin,
      returnTo: parsedState.returnTo,
      setCookies: [clearStateCookie, buildMemberSessionCookie(rawToken, maxAgeSec, https)],
    });
  } catch (err) {
    console.error('[auth/google/callback] member upsert/session error:', err);
    return buildOAuthRedirectResponse({
      origin: parsedState.origin,
      returnTo: parsedState.returnTo,
      error: 'Google 登录处理失败，请稍后重试',
      setCookies: [clearStateCookie],
    });
  }
}

export async function handleGithubStartRequest(req: Request): Promise<Response> {
  const clientId = (process.env.GITHUB_CLIENT_ID || '').trim();
  const clientSecret = (process.env.GITHUB_CLIENT_SECRET || '').trim();
  const origin = resolveOAuthOrigin(req);
  const url = new URL(req.url);
  const returnTo = sanitizeReturnTo(url.searchParams.get('returnTo'));

  if (!clientId || !clientSecret) {
    return buildOAuthRedirectResponse({
      origin,
      returnTo,
      error: '请使用弹窗内的 GitHub 设备码登录',
    });
  }

  const currentAuth = await getAuthenticatedMember(req);
  const isBind = url.searchParams.get('bind') === '1' && Boolean(currentAuth);

  const statePayload: OAuthStatePayload = {
    provider: 'github',
    nonce: crypto.randomBytes(16).toString('hex'),
    returnTo,
    linkMemberId: isBind && currentAuth ? currentAuth.member.id : null,
    origin,
    exp: Date.now() + OAUTH_STATE_TTL_SEC * 1000,
  };
  const signedState = signOAuthState(statePayload);
  const redirectUri = `${origin}/api/auth/github/callback`;

  const ghParams = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    scope: 'read:user user:email',
    state: statePayload.nonce,
  });

  const headers = new Headers({
    Location: `https://github.com/login/oauth/authorize?${ghParams.toString()}`,
    'Cache-Control': 'no-store',
  });
  headers.append('Set-Cookie', buildOAuthStateCookie(signedState, isHttpsRequest(req)));
  return new Response(null, { status: 302, headers });
}

export async function handleGithubCallbackRequest(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const code = url.searchParams.get('code');
  const stateNonce = url.searchParams.get('state') || '';
  const oauthErr = url.searchParams.get('error');
  const https = isHttpsRequest(req);
  const clearStateCookie = buildClearCookieHeader(OAUTH_STATE_COOKIE, https);

  const cookies = parseCookies(req.headers.get('cookie'));
  const parsedState = verifyOAuthState(cookies[OAUTH_STATE_COOKIE]);
  const fallbackOrigin = resolveOAuthOrigin(req);

  if (!parsedState || parsedState.provider !== 'github' || !safeEqualStrings(parsedState.nonce, stateNonce)) {
    return buildOAuthRedirectResponse({
      origin: parsedState?.origin || fallbackOrigin,
      returnTo: parsedState?.returnTo || '/',
      error: 'GitHub 授权状态校验失败，请重试',
      setCookies: [clearStateCookie],
    });
  }

  if (oauthErr || !code) {
    return buildOAuthRedirectResponse({
      origin: parsedState.origin,
      returnTo: parsedState.returnTo,
      error: oauthErr === 'access_denied' ? '已取消 GitHub 登录' : 'GitHub 授权失败',
      setCookies: [clearStateCookie],
    });
  }

  const clientId = (process.env.GITHUB_CLIENT_ID || '').trim();
  const clientSecret = (process.env.GITHUB_CLIENT_SECRET || '').trim();
  if (!clientId || !clientSecret) {
    return buildOAuthRedirectResponse({
      origin: parsedState.origin,
      returnTo: parsedState.returnTo,
      error: 'GitHub Redirect 密钥未配置',
      setCookies: [clearStateCookie],
    });
  }

  const redirectUri = `${parsedState.origin}/api/auth/github/callback`;
  let tokenRes: Response;
  try {
    tokenRes = await fetchGitHubOAuth(
      'https://github.com/login/oauth/access_token',
      '/github/token',
      {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          client_id: clientId,
          client_secret: clientSecret,
          code,
          redirect_uri: redirectUri,
        }),
      },
    );
  } catch (err) {
    console.error('[auth/github/callback] token exchange network error:', err);
    return buildOAuthRedirectResponse({
      origin: parsedState.origin,
      returnTo: parsedState.returnTo,
      error: 'GitHub 授权服务连接超时，请稍后重试',
      setCookies: [clearStateCookie],
    });
  }
  const tokenJson = (await tokenRes.json().catch(() => ({}))) as {
    access_token?: string;
    error?: string;
    error_description?: string;
  };
  if (!tokenRes.ok || !tokenJson.access_token) {
    console.error('[auth/github/callback] token exchange failed:', {
      status: tokenRes.status,
      error: tokenJson.error,
      errorDescription: tokenJson.error_description,
    });
    return buildOAuthRedirectResponse({
      origin: parsedState.origin,
      returnTo: parsedState.returnTo,
      error: tokenJson.error_description || 'GitHub Token 交换失败',
      setCookies: [clearStateCookie],
    });
  }

  const ghProfile = await fetchGithubUserProfile(tokenJson.access_token);
  if (!ghProfile) {
    return buildOAuthRedirectResponse({
      origin: parsedState.origin,
      returnTo: parsedState.returnTo,
      error: '无法读取 GitHub 用户资料',
      setCookies: [clearStateCookie],
    });
  }

  try {
    const { pool } = await getPayloadAndPool();
    const upserted = await upsertOrLinkGithubMember({
      pool,
      linkMemberId: parsedState.linkMemberId,
      githubId: ghProfile.id,
      githubLogin: ghProfile.login,
      email: ghProfile.email,
      emailVerified: ghProfile.emailVerified,
      displayName: ghProfile.name,
      avatarUrl: ghProfile.avatarUrl,
    });

    if (upserted.error || !upserted.memberRow) {
      return buildOAuthRedirectResponse({
        origin: parsedState.origin,
        returnTo: parsedState.returnTo,
        error: upserted.error || 'GitHub 登录失败',
        setCookies: [clearStateCookie],
      });
    }

    const { rawToken, maxAgeSec } = await createMemberSession({
      pool,
      memberId: upserted.memberRow.id,
      req,
      remember: true,
    });

    return buildOAuthRedirectResponse({
      origin: parsedState.origin,
      returnTo: parsedState.returnTo,
      setCookies: [clearStateCookie, buildMemberSessionCookie(rawToken, maxAgeSec, https)],
    });
  } catch (err) {
    console.error('[auth/github/callback] member upsert/session error:', err);
    return buildOAuthRedirectResponse({
      origin: parsedState.origin,
      returnTo: parsedState.returnTo,
      error: 'GitHub 登录处理失败，请稍后重试',
      setCookies: [clearStateCookie],
    });
  }
}

export async function handleGithubDeviceStartRequest(req: Request): Promise<Response> {
  const ctx = isAllowedRequestContext(req.headers);
  if (!ctx.ok) {
    return jsonNoStore({ ok: false, error: ctx.reason || 'Forbidden' }, 403);
  }

  const clientId = (process.env.GITHUB_CLIENT_ID || '').trim();
  if (!clientId) {
    return jsonNoStore({ ok: false, error: 'GitHub OAuth Client ID 尚未配置' }, 503);
  }

  let bind = false;
  try {
    const body = (await req.json()) as { bind?: unknown };
    bind = body?.bind === true;
  } catch {
    // Empty body is fine
  }

  const currentAuth = bind ? await getAuthenticatedMember(req) : null;

  let ghRes: Response;
  try {
    ghRes = await fetchGitHubOAuth('https://github.com/login/device/code', '/github/device-code', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'User-Agent': 'appcpj-auth/1.0',
      },
      body: JSON.stringify({
        client_id: clientId,
        scope: 'read:user user:email',
      }),
    });
  } catch (err) {
    console.error('[auth/github/device/start] network error:', err);
    return jsonNoStore({ ok: false, error: '连接 GitHub 授权服务超时，请稍后重试' }, 502);
  }

  const data = (await ghRes.json().catch(() => ({}))) as {
    device_code?: string;
    user_code?: string;
    verification_uri?: string;
    expires_in?: number;
    interval?: number;
    error?: string;
    error_description?: string;
  };

  if (!ghRes.ok || !data.device_code || !data.user_code || !data.verification_uri) {
    return jsonNoStore(
      { ok: false, error: data.error_description || data.error || '无法发起 GitHub 授权码请求' },
      502,
    );
  }

  const expiresIn = Math.min(Math.max(Number(data.expires_in || 900), 120), 1800);
  const interval = Math.max(Number(data.interval || 5), 5);
  const pollToken = encryptDevicePollToken({
    deviceCode: data.device_code,
    linkMemberId: currentAuth ? currentAuth.member.id : null,
    exp: Date.now() + expiresIn * 1000,
  });

  return jsonNoStore({
    ok: true,
    userCode: data.user_code,
    verificationUri: data.verification_uri,
    interval,
    expiresIn,
    pollToken,
  });
}

export async function handleGithubDevicePollRequest(req: Request): Promise<Response> {
  const ctx = isAllowedRequestContext(req.headers);
  if (!ctx.ok) {
    return jsonNoStore({ ok: false, error: ctx.reason || 'Forbidden' }, 403);
  }

  const clientId = (process.env.GITHUB_CLIENT_ID || '').trim();
  if (!clientId) {
    return jsonNoStore({ ok: false, error: 'GitHub OAuth Client ID 尚未配置' }, 503);
  }

  let body: { pollToken?: unknown };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return jsonNoStore({ ok: false, error: '请求格式不正确' }, 400);
  }

  const decoded = decryptDevicePollToken(typeof body.pollToken === 'string' ? body.pollToken : undefined);
  if (!decoded) {
    return jsonNoStore({ ok: false, status: 'expired', error: 'GitHub 授权码已过期，请重新获取' }, 400);
  }

  let ghRes: Response;
  try {
    ghRes = await fetchGitHubOAuth('https://github.com/login/oauth/access_token', '/github/token', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'User-Agent': 'appcpj-auth/1.0',
      },
      body: JSON.stringify({
        client_id: clientId,
        device_code: decoded.deviceCode,
        grant_type: 'urn:ietf:params:oauth:grant-type:device_code',
      }),
    });
  } catch (err) {
    console.error('[auth/github/device/poll] network error:', err);
    return jsonNoStore({ ok: false, error: '连接 GitHub 授权服务超时，请稍后重试' }, 502);
  }

  const tokenData = (await ghRes.json().catch(() => ({}))) as {
    access_token?: string;
    error?: string;
    error_description?: string;
  };

  if (tokenData.error === 'authorization_pending' || tokenData.error === 'slow_down') {
    return jsonNoStore({
      ok: true,
      status: 'pending',
      slowDown: tokenData.error === 'slow_down',
    });
  }

  if (tokenData.error === 'expired_token' || tokenData.error === 'access_denied') {
    return jsonNoStore(
      {
        ok: false,
        status: tokenData.error,
        error: tokenData.error === 'access_denied' ? '已取消 GitHub 授权' : 'GitHub 授权码已过期，请重试',
      },
      400,
    );
  }

  if (!tokenData.access_token) {
    return jsonNoStore(
      { ok: false, error: tokenData.error_description || 'GitHub 授权验证失败，请重试' },
      400,
    );
  }

  const ghProfile = await fetchGithubUserProfile(tokenData.access_token);
  if (!ghProfile) {
    return jsonNoStore({ ok: false, error: '无法读取 GitHub 用户资料' }, 502);
  }

  const { pool } = await getPayloadAndPool();
  const upserted = await upsertOrLinkGithubMember({
    pool,
    linkMemberId: decoded.linkMemberId,
    githubId: ghProfile.id,
    githubLogin: ghProfile.login,
    email: ghProfile.email,
    emailVerified: ghProfile.emailVerified,
    displayName: ghProfile.name,
    avatarUrl: ghProfile.avatarUrl,
  });

  if (upserted.error || !upserted.memberRow) {
    return jsonNoStore({ ok: false, error: upserted.error || 'GitHub 登录失败' }, 409);
  }

  const { rawToken, maxAgeSec } = await createMemberSession({
    pool,
    memberId: upserted.memberRow.id,
    req,
    remember: true,
  });

  return jsonNoStore(
    {
      ok: true,
      status: 'authenticated',
      member: toPublicMember(upserted.memberRow),
      requiresEmailBinding: memberRequiresEmailBinding(toPublicMember(upserted.memberRow)),
    },
    200,
    [buildMemberSessionCookie(rawToken, maxAgeSec, isHttpsRequest(req))],
  );
}

// ==============================================================================
// Marketing Unsubscribe (1-Click CAN-SPAM / Resend Compliance) & Admin Export
// ==============================================================================

function escapeHtml(str: string): string {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function buildUnsubscribeHtml(params: {
  ok: boolean;
  title: string;
  body: string;
  email?: string | null;
}): string {
  const siteUrl = (process.env.WEB_PUBLIC_URL || 'https://appcpj.com').replace(/\/+$/, '');
  const emailLine = params.email
    ? `<p style="margin:16px 0 0;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px;color:#242424;background:#F9F9F9;border:1px solid #F2F2F2;border-radius:4px;padding:10px 14px;">${escapeHtml(params.email)}</p>`
    : '';
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex, nofollow" />
  <title>${escapeHtml(params.title)} · 软件测评君</title>
</head>
<body style="margin:0;padding:48px 16px;background:#FFFFFF;color:#242424;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','PingFang SC','Hiragino Sans GB','Microsoft YaHei',sans-serif;">
  <main style="max-width:480px;margin:0 auto;border:1px solid #F2F2F2;border-radius:6px;padding:36px 32px;background:#FFFFFF;">
    <div style="font-size:12px;font-weight:600;color:#6B6B6B;letter-spacing:0.04em;padding-bottom:14px;border-bottom:1px solid #F2F2F2;">
      软件测评君 · 邮件订阅管理
    </div>
    <h1 style="margin:20px 0 10px;font-size:22px;line-height:30px;font-weight:700;color:${params.ok ? '#242424' : '#B91C1C'};">
      ${escapeHtml(params.title)}
    </h1>
    <p style="margin:0;font-size:15px;line-height:24px;color:#6B6B6B;">
      ${escapeHtml(params.body)}
    </p>
    ${emailLine}
    <div style="margin-top:28px;display:flex;gap:12px;flex-wrap:wrap;">
      <a href="${escapeHtml(siteUrl)}/account/#profile" style="display:inline-block;border-radius:9999px;background:#242424;color:#FFFFFF;text-decoration:none;padding:9px 20px;font-size:13px;font-weight:500;">
        前往个人中心管理偏好
      </a>
      <a href="${escapeHtml(siteUrl)}/" style="display:inline-block;border-radius:9999px;border:1px solid #E5E5E5;background:#FFFFFF;color:#242424;text-decoration:none;padding:9px 20px;font-size:13px;font-weight:500;">
        返回首页
      </a>
    </div>
  </main>
</body>
</html>`;
}

export async function handleUnsubscribeRequest(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const token = (url.searchParams.get('token') || '').trim();

  if (!token || token.length < 16) {
    return new Response(
      buildUnsubscribeHtml({
        ok: false,
        title: '退订链接无效',
        body: '缺少有效的退订凭证。您可以随时登录软件测评君个人中心关闭邮件订阅。',
      }),
      {
        status: 400,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-store',
        },
      },
    );
  }

  const { pool } = await getPayloadAndPool();
  const updated = await pool.query<{ email: string | null; display_name: string }>(
    `UPDATE site_members
     SET marketing_subscribed = FALSE, updated_at = NOW()
     WHERE unsubscribe_token = $1
     RETURNING email, display_name`,
    [token],
  );

  if (updated.rows.length === 0) {
    return new Response(
      buildUnsubscribeHtml({
        ok: false,
        title: '退订链接已失效',
        body: '未找到对应的订阅记录，可能已被退订或链接有误。您也可以登录个人中心确认订阅状态。',
      }),
      {
        status: 404,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-store',
        },
      },
    );
  }

  const row = updated.rows[0];
  return new Response(
    buildUnsubscribeHtml({
      ok: true,
      title: '已成功退订软件测评君周报',
      body: '我们将不再向此邮箱发送精选好软推荐与限免情报邮件（重要账号安全验证码不受影响）。如需重新订阅，可随时在个人中心开启。',
      email: row.email,
    }),
    {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    },
  );
}

function escapeCsvCell(val: unknown): string {
  const str = String(val ?? '');
  if (/[",\r\n]/.test(str)) {
    return `"${str.replaceAll('"', '""')}"`;
  }
  return str;
}

export async function handleMarketingSubscribersExportRequest(req: Request): Promise<Response> {
  const { payload, pool } = await getPayloadAndPool();

  const expectedSecret = (process.env.PAYLOAD_SECRET || '').trim();
  const headerSecret = (req.headers.get('x-admin-secret') || '').trim();
  let authorized = Boolean(expectedSecret && headerSecret && safeEqualStrings(headerSecret, expectedSecret));

  if (!authorized) {
    try {
      const authResult = await payload.auth({ headers: req.headers });
      if (authResult?.user) {
        authorized = true;
      }
    } catch {
      authorized = false;
    }
  }

  if (!authorized) {
    return jsonNoStore({ ok: false, error: 'Unauthorized' }, 401);
  }

  const res = await pool.query<{
    email: string;
    display_name: string;
    marketing_subscribed: boolean;
    unsubscribe_token: string | null;
    created_at: string | Date;
    last_login_at: string | Date | null;
  }>(
    `SELECT email, display_name, marketing_subscribed, unsubscribe_token, created_at, last_login_at
     FROM site_members
     WHERE status = 'active'
       AND email IS NOT NULL
       AND email_verified = TRUE
       AND marketing_subscribed = TRUE
     ORDER BY created_at DESC`,
  );

  const siteUrl = (process.env.WEB_PUBLIC_URL || 'https://appcpj.com').replace(/\/+$/, '');
  const subscribers = res.rows.map((row) => ({
    email: row.email,
    display_name: row.display_name,
    marketing_subscribed: Boolean(row.marketing_subscribed),
    unsubscribe_url: row.unsubscribe_token
      ? `${siteUrl}/api/auth/unsubscribe?token=${encodeURIComponent(row.unsubscribe_token)}`
      : null,
    created_at: row.created_at instanceof Date ? row.created_at.toISOString() : String(row.created_at),
    last_login_at: row.last_login_at
      ? row.last_login_at instanceof Date
        ? row.last_login_at.toISOString()
        : String(row.last_login_at)
      : null,
  }));

  const url = new URL(req.url);
  if ((url.searchParams.get('format') || '').toLowerCase() === 'csv') {
    const header = 'email,display_name,marketing_subscribed,created_at,last_login_at,unsubscribe_url';
    const lines = subscribers.map((s) =>
      [
        escapeCsvCell(s.email),
        escapeCsvCell(s.display_name),
        escapeCsvCell(s.marketing_subscribed),
        escapeCsvCell(s.created_at),
        escapeCsvCell(s.last_login_at || ''),
        escapeCsvCell(s.unsubscribe_url || ''),
      ].join(','),
    );
    const csv = `\uFEFF${[header, ...lines].join('\r\n')}\r\n`;
    return new Response(csv, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="appcpj-marketing-subscribers.csv"',
        'Cache-Control': 'no-store',
      },
    });
  }

  return jsonNoStore({
    ok: true,
    count: subscribers.length,
    subscribers,
  });
}
