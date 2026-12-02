import crypto from 'node:crypto';

export const TARGET_KEY_REGEX = /^(app:[a-z0-9-]+|tutorial:[a-z0-9-]+\/[a-z0-9-]+)$/;

export const BOT_UA_REGEX =
  /bot|spider|crawler|slurp|headless|phantom|puppeteer|playwright|selenium|curl|wget|python|httpx|aiohttp|go-http-client|axios|postman|insomnia|lighthouse|pagespeed/i;

export const POW_BITS_VIEW = 14;
export const POW_BITS_LIKE = 15;
export const MIN_VIEW_DWELL_MS = 4800;
export const MIN_LIKE_DWELL_MS = 1000;
export const MAX_TOKEN_AGE_MS = 3_600_000;

export const VISITOR_COOKIE_NAME = 'ap_vid';
export const VISITOR_COOKIE_MAX_AGE = 31_536_000; // 1 year

export interface EngagementTokenPayload {
  key: string;
  vidUuid: string;
  ipSubnetHash: string;
  uaHash: string;
  issuedAt: number;
  viewNonce: string;
  likeNonce: string;
  powBitsView: number;
  powBitsLike: number;
}

export interface VerifiedVisitorCookie {
  vidUuid: string;
  issuedMs: number;
  raw: string;
}

export interface VerifiedWechatSession {
  openId: string;
  unionId?: string;
}

export function getEngagementSecret(): string {
  return (
    process.env.ENGAGEMENT_SECRET ||
    process.env.PAYLOAD_SECRET ||
    'dev-only-insecure-secret-change-me'
  );
}

export function getWechatSecret(): string {
  return process.env.PAYLOAD_SECRET || 'dev-only-insecure-secret-change-me';
}

export function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input)
    .toString('base64')
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replace(/=+$/g, '');
}

export function base64UrlDecode(input: string): Buffer {
  const normalized = input.replaceAll('-', '+').replaceAll('_', '/');
  const padLen = (4 - (normalized.length % 4)) % 4;
  return Buffer.from(normalized + '='.repeat(padLen), 'base64');
}

export function hmacHex(data: string, secret = getEngagementSecret()): string {
  return crypto.createHmac('sha256', secret).update(data).digest('hex');
}

export function hmacBase64Url(data: string, secret = getEngagementSecret()): string {
  return base64UrlEncode(crypto.createHmac('sha256', secret).update(data).digest());
}

export function safeEqualStrings(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function isValidTargetKeyFormat(key: string): boolean {
  return TARGET_KEY_REGEX.test(key);
}

export function isBotUserAgent(ua: string | null | undefined): boolean {
  const trimmed = (ua || '').trim();
  if (trimmed.length < 15) return true;
  return BOT_UA_REGEX.test(trimmed);
}

export function getAllowedSiteOrigins(): Set<string> {
  const origins = new Set<string>([
    'https://appcpj.com',
    'https://www.appcpj.com',
    'https://appcpj-web-ssqii65n.sealosgzg.site',
    'https://appcpj-cms-ssqii65n.sealosgzg.site',
    'https://appcpj-web-ewryfpxj.sealosbja.site',
    'http://localhost:4321',
    'http://localhost:3001',
    'http://127.0.0.1:4321',
    'http://127.0.0.1:3001',
  ]);

  for (const envUrl of [process.env.WEB_PUBLIC_URL, process.env.CMS_PUBLIC_URL]) {
    if (!envUrl) continue;
    try {
      origins.add(new URL(envUrl).origin);
    } catch {
      // Ignore invalid env URL
    }
  }
  return origins;
}

export function isAllowedOrigin(origin: string | null | undefined): boolean {
  if (!origin) return false;
  try {
    const parsed = new URL(origin);
    if (getAllowedSiteOrigins().has(parsed.origin)) return true;
    if (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1') {
      return true;
    }
    if (
      parsed.protocol === 'https:' &&
      (parsed.hostname.endsWith('.sealosgzg.site') || parsed.hostname.endsWith('.sealosbja.site'))
    ) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

export function isAllowedRequestContext(headers: Headers): { ok: boolean; reason?: string } {
  const secFetchSite = (headers.get('sec-fetch-site') || '').trim().toLowerCase();
  const origin = headers.get('origin');

  if (secFetchSite === 'cross-site' && !isAllowedOrigin(origin)) {
    return { ok: false, reason: 'Cross-site request rejected' };
  }

  if (origin && !isAllowedOrigin(origin)) {
    return { ok: false, reason: 'Disallowed origin' };
  }

  return { ok: true };
}

export function extractClientIp(headers: Headers): string {
  const realIp = (headers.get('x-real-ip') || '').trim();
  const xff = (headers.get('x-forwarded-for') || '').trim();
  let raw = realIp || (xff ? xff.split(',')[0].trim() : '') || '127.0.0.1';

  // Strip bracketed IPv6 with optional port: [::1]:12345
  if (raw.startsWith('[')) {
    const closing = raw.indexOf(']');
    if (closing > 1) raw = raw.slice(1, closing);
  } else if (/^\d{1,3}(\.\d{1,3}){3}:\d+$/.test(raw)) {
    raw = raw.split(':')[0];
  }

  if (raw.toLowerCase().startsWith('::ffff:')) {
    raw = raw.slice(7);
  }

  return raw || '127.0.0.1';
}

function expandIpv6Hextets(ip: string): string[] | null {
  const zoneIdx = ip.indexOf('%');
  const clean = zoneIdx >= 0 ? ip.slice(0, zoneIdx) : ip;
  const parts = clean.split('::');
  if (parts.length > 2) return null;

  const left = parts[0] ? parts[0].split(':').filter(Boolean) : [];
  const right = parts.length === 2 && parts[1] ? parts[1].split(':').filter(Boolean) : [];
  const missing = 8 - (left.length + right.length);
  if (missing < 0) return null;

  const full =
    parts.length === 2
      ? [...left, ...Array<string>(missing).fill('0'), ...right]
      : left;
  if (full.length !== 8) return null;

  return full.map((h) => h.toLowerCase().padStart(4, '0'));
}

export function normalizeIpSubnet(ip: string): string {
  const ipv4Match = ip.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    return `${ipv4Match[1]}.${ipv4Match[2]}.${ipv4Match[3]}.0/24`;
  }

  if (ip.includes(':')) {
    const hextets = expandIpv6Hextets(ip);
    if (hextets) {
      return `${hextets[0]}:${hextets[1]}:${hextets[2]}::/48`;
    }
  }

  return `${ip}/unknown`;
}

export function hashIp(ip: string, secret = getEngagementSecret()): string {
  return hmacHex(`ip:${ip}`, secret);
}

export function hashIpSubnet(ip: string, secret = getEngagementSecret()): string {
  return hmacHex(`subnet:${normalizeIpSubnet(ip)}`, secret);
}

export function hashUserAgent(ua: string, secret = getEngagementSecret()): string {
  return hmacHex(`ua:${ua.trim()}`, secret);
}

export function parseCookies(cookieHeader: string | null | undefined): Record<string, string> {
  const result: Record<string, string> = {};
  if (!cookieHeader) return result;

  for (const part of cookieHeader.split(';')) {
    const eqIdx = part.indexOf('=');
    if (eqIdx <= 0) continue;
    const name = part.slice(0, eqIdx).trim();
    const val = part.slice(eqIdx + 1).trim();
    if (name) {
      try {
        result[name] = decodeURIComponent(val);
      } catch {
        result[name] = val;
      }
    }
  }
  return result;
}

export function createSignedVisitorCookie(
  secret = getEngagementSecret(),
  nowMs = Date.now(),
): VerifiedVisitorCookie {
  const vidUuid = crypto.randomUUID();
  const payload = `${vidUuid}.${nowMs}`;
  const sig = hmacBase64Url(`vid:${payload}`, secret);
  return {
    vidUuid,
    issuedMs: nowMs,
    raw: `${payload}.${sig}`,
  };
}

export function verifySignedVisitorCookie(
  rawCookie: string | undefined,
  secret = getEngagementSecret(),
): VerifiedVisitorCookie | null {
  if (!rawCookie) return null;
  const parts = rawCookie.split('.');
  if (parts.length !== 3) return null;
  const [vidUuid, issuedStr, sig] = parts;
  if (!/^[0-9a-f-]{36}$/i.test(vidUuid)) return null;
  const issuedMs = Number(issuedStr);
  if (!Number.isFinite(issuedMs) || issuedMs <= 0) return null;

  const expected = hmacBase64Url(`vid:${vidUuid}.${issuedStr}`, secret);
  if (!safeEqualStrings(sig, expected)) return null;

  return { vidUuid, issuedMs, raw: rawCookie };
}

export function buildVisitorSetCookieHeader(cookieValue: string, isHttps: boolean): string {
  const attrs = [
    `${VISITOR_COOKIE_NAME}=${cookieValue}`,
    'HttpOnly',
    'Path=/',
    'SameSite=Lax',
    `Max-Age=${VISITOR_COOKIE_MAX_AGE}`,
  ];
  if (isHttps) attrs.push('Secure');
  return attrs.join('; ');
}

export function verifyWechatSessionJwt(
  token: string | undefined,
  secret = getWechatSecret(),
  nowSec = Math.floor(Date.now() / 1000),
): VerifiedWechatSession | null {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [headerSeg, payloadSeg, sigSeg] = parts;
  if (!headerSeg || !payloadSeg || !sigSeg) return null;

  const expectedSig = base64UrlEncode(
    crypto.createHmac('sha256', secret).update(`${headerSeg}.${payloadSeg}`).digest(),
  );
  if (!safeEqualStrings(sigSeg, expectedSig)) return null;

  try {
    const parsed = JSON.parse(base64UrlDecode(payloadSeg).toString('utf8')) as {
      openId?: unknown;
      unionId?: unknown;
      exp?: unknown;
    };
    if (typeof parsed.openId !== 'string' || parsed.openId.length < 3) return null;
    if (typeof parsed.exp === 'number' && parsed.exp < nowSec) return null;
    return {
      openId: parsed.openId,
      unionId: typeof parsed.unionId === 'string' ? parsed.unionId : undefined,
    };
  } catch {
    return null;
  }
}

export function resolveActorHash(
  cookies: Record<string, string>,
  engagementSecret = getEngagementSecret(),
  wechatSecret = getWechatSecret(),
): { actorHash: string | null; visitorCookie: VerifiedVisitorCookie | null } {
  const wxToken = cookies.ap_wx_session || cookies.app_picks_wx_session;
  const wx = verifyWechatSessionJwt(wxToken, wechatSecret);
  const visitorCookie = verifySignedVisitorCookie(cookies[VISITOR_COOKIE_NAME], engagementSecret);

  if (wx) {
    return {
      actorHash: `wx:${hmacHex(`wx:${wx.openId}`, engagementSecret)}`,
      visitorCookie,
    };
  }

  if (visitorCookie) {
    return {
      actorHash: `vid:${hmacHex(`vid:${visitorCookie.vidUuid}`, engagementSecret)}`,
      visitorCookie,
    };
  }

  return { actorHash: null, visitorCookie: null };
}

export function signEngagementToken(
  payload: EngagementTokenPayload,
  secret = getEngagementSecret(),
): string {
  const encoded = base64UrlEncode(JSON.stringify(payload));
  const sig = hmacBase64Url(`tok:${encoded}`, secret);
  return `${encoded}.${sig}`;
}

export function verifyEngagementToken(
  token: string | undefined,
  secret = getEngagementSecret(),
): EngagementTokenPayload | null {
  if (!token || typeof token !== 'string') return null;
  const dot = token.indexOf('.');
  if (dot <= 0 || dot !== token.lastIndexOf('.')) return null;

  const encoded = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expected = hmacBase64Url(`tok:${encoded}`, secret);
  if (!safeEqualStrings(sig, expected)) return null;

  try {
    const parsed = JSON.parse(base64UrlDecode(encoded).toString('utf8')) as Partial<EngagementTokenPayload>;
    if (
      typeof parsed.key !== 'string' ||
      typeof parsed.vidUuid !== 'string' ||
      typeof parsed.ipSubnetHash !== 'string' ||
      typeof parsed.uaHash !== 'string' ||
      typeof parsed.issuedAt !== 'number' ||
      typeof parsed.viewNonce !== 'string' ||
      typeof parsed.likeNonce !== 'string' ||
      typeof parsed.powBitsView !== 'number' ||
      typeof parsed.powBitsLike !== 'number'
    ) {
      return null;
    }
    return parsed as EngagementTokenPayload;
  } catch {
    return null;
  }
}

export function createEngagementToken(params: {
  key: string;
  vidUuid: string;
  ipSubnetHash: string;
  uaHash: string;
  issuedAt?: number;
  secret?: string;
}): { token: string; payload: EngagementTokenPayload } {
  const payload: EngagementTokenPayload = {
    key: params.key,
    vidUuid: params.vidUuid,
    ipSubnetHash: params.ipSubnetHash,
    uaHash: params.uaHash,
    issuedAt: params.issuedAt ?? Date.now(),
    viewNonce: crypto.randomBytes(16).toString('hex'),
    likeNonce: crypto.randomBytes(16).toString('hex'),
    powBitsView: POW_BITS_VIEW,
    powBitsLike: POW_BITS_LIKE,
  };
  return {
    token: signEngagementToken(payload, params.secret),
    payload,
  };
}

export function hasLeadingZeroBits(bytes: Uint8Array, bits: number): boolean {
  if (bits <= 0) return true;
  const fullBytes = Math.floor(bits / 8);
  const remBits = bits % 8;
  if (bytes.length < fullBytes + (remBits > 0 ? 1 : 0)) return false;

  for (let i = 0; i < fullBytes; i++) {
    if (bytes[i] !== 0) return false;
  }
  if (remBits > 0 && bytes[fullBytes] >> (8 - remBits) !== 0) {
    return false;
  }
  return true;
}

export function verifyPow(
  token: string,
  action: 'view' | 'like',
  pow: string | undefined,
  requiredBits: number,
): boolean {
  if (typeof pow !== 'string' || pow.length === 0 || pow.length > 64) {
    return false;
  }
  const digest = crypto
    .createHash('sha256')
    .update(`${token}:${action}:${pow}`)
    .digest();
  return hasLeadingZeroBits(digest, requiredBits);
}

export function solvePowSync(
  token: string,
  action: 'view' | 'like',
  requiredBits: number,
  maxIterations = 2_000_000,
): string {
  for (let i = 0; i < maxIterations; i++) {
    const candidate = i.toString(36);
    if (verifyPow(token, action, candidate, requiredBits)) {
      return candidate;
    }
  }
  throw new Error(`Failed to solve ${requiredBits}-bit PoW within ${maxIterations} iterations`);
}

export function verifyDwellWindow(
  issuedAt: number,
  minMs: number,
  maxMs = MAX_TOKEN_AGE_MS,
  nowMs = Date.now(),
): { ok: boolean; elapsedMs: number; reason?: string } {
  const elapsedMs = nowMs - issuedAt;
  if (!Number.isFinite(elapsedMs) || elapsedMs < minMs) {
    return { ok: false, elapsedMs, reason: 'Dwell time too short' };
  }
  if (elapsedMs > maxMs) {
    return { ok: false, elapsedMs, reason: 'Challenge expired' };
  }
  return { ok: true, elapsedMs };
}

export class SlidingWindowRateLimiter {
  private readonly hits = new Map<string, number[]>();
  private lastPruneMs = 0;

  check(key: string, maxRequests: number, windowMs: number, nowMs = Date.now()): boolean {
    if (nowMs - this.lastPruneMs > 60_000) {
      this.prune(windowMs, nowMs);
      this.lastPruneMs = nowMs;
    }

    const cutoff = nowMs - windowMs;
    const timestamps = (this.hits.get(key) ?? []).filter((ts) => ts > cutoff);
    if (timestamps.length >= maxRequests) {
      this.hits.set(key, timestamps);
      return false;
    }
    timestamps.push(nowMs);
    this.hits.set(key, timestamps);
    return true;
  }

  isLimited(key: string, maxRequests: number, windowMs: number, nowMs = Date.now()): boolean {
    const cutoff = nowMs - windowMs;
    const timestamps = (this.hits.get(key) ?? []).filter((ts) => ts > cutoff);
    this.hits.set(key, timestamps);
    return timestamps.length >= maxRequests;
  }

  record(key: string, windowMs: number, nowMs = Date.now()): void {
    const cutoff = nowMs - windowMs;
    const timestamps = (this.hits.get(key) ?? []).filter((ts) => ts > cutoff);
    timestamps.push(nowMs);
    this.hits.set(key, timestamps);
  }

  private prune(windowMs: number, nowMs: number): void {
    const cutoff = nowMs - windowMs;
    for (const [k, list] of this.hits.entries()) {
      const kept = list.filter((ts) => ts > cutoff);
      if (kept.length === 0) {
        this.hits.delete(k);
      } else {
        this.hits.set(k, kept);
      }
    }
  }
}
