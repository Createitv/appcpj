import crypto from 'node:crypto';
import {
  base64UrlDecode,
  base64UrlEncode,
  getEngagementSecret,
  hasLeadingZeroBits,
  hmacBase64Url,
  hmacHex,
  safeEqualStrings,
} from './engagement-crypto.js';

export const MEMBER_SESSION_COOKIE = 'ap_member_session';
export const AUTH_POW_BITS = 14;
export const AUTH_CHALLENGE_MAX_AGE_MS = 15 * 60 * 1000;
export const SESSION_TTL_REMEMBER_SEC = 30 * 24 * 60 * 60;
export const SESSION_TTL_SHORT_SEC = 7 * 24 * 60 * 60;
export const EMAIL_CODE_TTL_MS = 10 * 60 * 1000;
export const EMAIL_CODE_MAX_ATTEMPTS = 5;

export interface AuthChallengePayload {
  nonce: string;
  ipSubnetHash: string;
  uaHash: string;
  issuedAt: number;
  powBits: number;
}

export function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

export function isValidEmail(email: string): boolean {
  if (!email || email.length > 254) return false;
  return /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i.test(
    email,
  );
}

export function validatePassword(password: string): { ok: boolean; error?: string } {
  if (typeof password !== 'string' || password.length < 8) {
    return { ok: false, error: '密码长度至少为 8 位' };
  }
  if (password.length > 128) {
    return { ok: false, error: '密码长度不能超过 128 位' };
  }
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    return { ok: false, error: '密码必须同时包含至少 1 个字母和 1 个数字' };
  }
  return { ok: true };
}

export function sanitizeDisplayName(raw: string | undefined | null, fallbackEmail?: string | null): string {
  const cleaned = (raw || '').replace(/\s+/g, ' ').trim();
  if (cleaned.length > 0) {
    return cleaned.slice(0, 32);
  }
  if (fallbackEmail) {
    const localPart = fallbackEmail.split('@')[0]?.trim() || '';
    if (localPart) return localPart.slice(0, 32);
  }
  return '新成员';
}

export function sanitizeBio(raw: string | undefined | null): string {
  return (raw || '').replace(/\r\n/g, '\n').trim().slice(0, 200);
}

export function hashPassword(password: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const salt = crypto.randomBytes(16).toString('hex');
    crypto.scrypt(password, salt, 64, { N: 16384, r: 8, p: 1 }, (err, derivedKey) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(`scrypt$${salt}$${derivedKey.toString('hex')}`);
    });
  });
}

export function verifyPassword(
  password: string,
  storedHash: string | null | undefined,
): Promise<boolean> {
  if (!password || !storedHash) return Promise.resolve(false);
  const parts = storedHash.split('$');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return Promise.resolve(false);
  const [, salt, keyHex] = parts;
  if (!salt || !keyHex || keyHex.length !== 128) return Promise.resolve(false);

  return new Promise((resolve) => {
    crypto.scrypt(password, salt, 64, { N: 16384, r: 8, p: 1 }, (err, derivedKey) => {
      if (err) {
        resolve(false);
        return;
      }
      try {
        const expected = Buffer.from(keyHex, 'hex');
        if (expected.length !== derivedKey.length) {
          resolve(false);
          return;
        }
        resolve(crypto.timingSafeEqual(expected, derivedKey));
      } catch {
        resolve(false);
      }
    });
  });
}

export function generateSessionToken(): { rawToken: string; tokenHash: string } {
  const rawToken = crypto.randomBytes(32).toString('hex');
  return {
    rawToken,
    tokenHash: hashSessionToken(rawToken),
  };
}

export function hashSessionToken(rawToken: string): string {
  return crypto.createHash('sha256').update(rawToken).digest('hex');
}

export function generateSixDigitCode(): string {
  return String(crypto.randomInt(100000, 1000000));
}

export function hashEmailCode(
  email: string,
  purpose: string,
  code: string,
  secret = getEngagementSecret(),
): string {
  return hmacHex(`email_code:${purpose}:${normalizeEmail(email)}:${code.trim()}`, secret);
}

export function memberActorHash(memberId: string, secret = getEngagementSecret()): string {
  return `user:${hmacHex(`user:${memberId}`, secret)}`;
}

export function createAuthChallenge(params: {
  ipSubnetHash: string;
  uaHash: string;
  issuedAt?: number;
  secret?: string;
}): { challenge: string; payload: AuthChallengePayload } {
  const payload: AuthChallengePayload = {
    nonce: crypto.randomBytes(16).toString('hex'),
    ipSubnetHash: params.ipSubnetHash,
    uaHash: params.uaHash,
    issuedAt: params.issuedAt ?? Date.now(),
    powBits: AUTH_POW_BITS,
  };
  const encoded = base64UrlEncode(JSON.stringify(payload));
  const sig = hmacBase64Url(`auth_ch:${encoded}`, params.secret);
  return { challenge: `${encoded}.${sig}`, payload };
}

export function verifyAuthChallenge(
  token: string | undefined,
  expectedIpSubnetHash: string,
  expectedUaHash: string,
  secret = getEngagementSecret(),
  nowMs = Date.now(),
): AuthChallengePayload | null {
  if (!token || typeof token !== 'string') return null;
  const dot = token.indexOf('.');
  if (dot <= 0 || dot !== token.lastIndexOf('.')) return null;

  const encoded = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expectedSig = hmacBase64Url(`auth_ch:${encoded}`, secret);
  if (!safeEqualStrings(sig, expectedSig)) return null;

  try {
    const parsed = JSON.parse(base64UrlDecode(encoded).toString('utf8')) as Partial<AuthChallengePayload>;
    if (
      typeof parsed.nonce !== 'string' ||
      typeof parsed.ipSubnetHash !== 'string' ||
      typeof parsed.uaHash !== 'string' ||
      typeof parsed.issuedAt !== 'number' ||
      typeof parsed.powBits !== 'number'
    ) {
      return null;
    }
    if (parsed.ipSubnetHash !== expectedIpSubnetHash || parsed.uaHash !== expectedUaHash) {
      return null;
    }
    const age = nowMs - parsed.issuedAt;
    if (!Number.isFinite(age) || age < 0 || age > AUTH_CHALLENGE_MAX_AGE_MS) {
      return null;
    }
    return parsed as AuthChallengePayload;
  } catch {
    return null;
  }
}

export function verifyAuthPow(
  challenge: string,
  pow: string | undefined,
  requiredBits = AUTH_POW_BITS,
): boolean {
  if (typeof pow !== 'string' || pow.length === 0 || pow.length > 64) {
    return false;
  }
  const digest = crypto.createHash('sha256').update(`${challenge}:auth:${pow}`).digest();
  return hasLeadingZeroBits(digest, requiredBits);
}

export function solveAuthPowSync(
  challenge: string,
  requiredBits = AUTH_POW_BITS,
  maxIterations = 2_000_000,
): string {
  for (let i = 0; i < maxIterations; i++) {
    const candidate = i.toString(36);
    if (verifyAuthPow(challenge, candidate, requiredBits)) {
      return candidate;
    }
  }
  throw new Error(`Failed to solve ${requiredBits}-bit auth PoW`);
}

export function buildMemberSessionCookie(
  rawToken: string,
  maxAgeSec: number,
  isHttps: boolean,
): string {
  const attrs = [
    `${MEMBER_SESSION_COOKIE}=${rawToken}`,
    'HttpOnly',
    'Path=/',
    'SameSite=Lax',
    `Max-Age=${maxAgeSec}`,
  ];
  if (isHttps) attrs.push('Secure');
  return attrs.join('; ');
}

export function buildClearCookieHeader(name: string, isHttps: boolean): string {
  const attrs = [`${name}=`, 'HttpOnly', 'Path=/', 'SameSite=Lax', 'Max-Age=0'];
  if (isHttps) attrs.push('Secure');
  return attrs.join('; ');
}

export function isWechatConfigured(): boolean {
  return Boolean(
    process.env.WECHAT_APP_ID?.trim() ||
      process.env.WECHAT_OPEN_APP_ID?.trim() ||
      process.env.WECHAT_MP_APP_ID?.trim(),
  );
}

export function isDevSimulatorAllowed(nodeEnv = process.env.NODE_ENV): boolean {
  return nodeEnv !== 'production';
}
