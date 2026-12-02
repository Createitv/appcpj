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
  hashIp,
  hashIpSubnet,
  hashUserAgent,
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
  display_name: string;
  avatar_url: string | null;
  bio: string;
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
  displayName: string;
  avatarUrl: string | null;
  bio: string;
  createdAt: string;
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
          display_name TEXT NOT NULL,
          avatar_url TEXT,
          bio TEXT NOT NULL DEFAULT '',
          status TEXT NOT NULL DEFAULT 'active',
          last_login_at TIMESTAMPTZ,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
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
    displayName: row.display_name,
    avatarUrl: row.avatar_url || null,
    bio: row.bio || '',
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
       m.wechat_openid, m.wechat_unionid, m.display_name,
       m.avatar_url, m.bio, m.status, m.last_login_at,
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
  purpose: EmailCodePurpose,
  code: string,
): Promise<{ ok: boolean; error?: string; status?: number }> {
  const normalized = normalizeEmail(email);
  const cleanCode = code.trim();
  if (!/^\d{6}$/.test(cleanCode)) {
    return { ok: false, error: '请输入 6 位数字验证码', status: 400 };
  }

  const res = await pool.query<{
    id: number;
    code_hash: string;
    attempts: number;
  }>(
    `SELECT id, code_hash, attempts
     FROM site_email_codes
     WHERE email = $1
       AND purpose = $2
       AND used_at IS NULL
       AND expires_at > NOW()
     ORDER BY created_at DESC
     LIMIT 1`,
    [normalized, purpose],
  );

  const record = res.rows[0];
  if (!record) {
    return { ok: false, error: '验证码不存在或已过期，请重新获取', status: 400 };
  }

  if (Number(record.attempts) >= EMAIL_CODE_MAX_ATTEMPTS) {
    await pool.query('UPDATE site_email_codes SET used_at = NOW() WHERE id = $1', [record.id]);
    return { ok: false, error: '验证码错误次数过多，已失效，请重新获取', status: 429 };
  }

  const expectedHash = hashEmailCode(normalized, purpose, cleanCode);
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
  return jsonNoStore({
    ok: true,
    emailPassword: true,
    emailOtp: isEmailDeliveryConfigured(),
    wechatQr: wechatConfigured || isDevSimulatorAllowed(),
    wechatConfigured,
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

  if (!isValidEmail(email)) {
    return jsonNoStore({ ok: false, error: '请输入有效的邮箱地址' }, 400);
  }

  const pwCheck = validatePassword(password);
  if (!pwCheck.ok) {
    return jsonNoStore({ ok: false, error: pwCheck.error || '密码格式不符合要求' }, 400);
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
  if (code) {
    const codeCheck = await consumeEmailCode(pool, email, 'register', code);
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

  const inserted = await pool.query<MemberRow>(
    `INSERT INTO site_members (id, email, email_verified, password_hash, display_name)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [memberId, email, emailVerified, passwordHash, displayName],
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
  if (!isValidEmail(email)) {
    return jsonNoStore({ ok: false, error: '请输入有效的邮箱地址' }, 400);
  }
  if (!VALID_PURPOSES.has(purpose)) {
    return jsonNoStore({ ok: false, error: '不支持的验证码用途' }, 400);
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

  if (!isValidEmail(email)) {
    return jsonNoStore({ ok: false, error: '请输入有效的邮箱地址' }, 400);
  }

  const { pool } = await getPayloadAndPool();
  const codeCheck = await consumeEmailCode(pool, email, 'login', code);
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
    const created = await pool.query<MemberRow>(
      `INSERT INTO site_members (id, email, email_verified, display_name)
       VALUES ($1, $2, TRUE, $3)
       RETURNING *`,
      [memberId, email, displayName],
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
  const created = await pool.query<MemberRow>(
    `INSERT INTO site_members (id, wechat_openid, wechat_unionid, display_name, avatar_url)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [memberId, openId, unionId || null, displayName, avatarUrl || null],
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

  let body: { displayName?: unknown; bio?: unknown };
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

  const { pool } = await getPayloadAndPool();
  const updated = await pool.query<MemberRow>(
    `UPDATE site_members
     SET display_name = $2, bio = $3, updated_at = NOW()
     WHERE id = $1
     RETURNING *`,
    [auth.member.id, displayName, bio],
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
