import crypto from 'node:crypto';
import type { Endpoint } from 'payload';

export interface WechatSessionPayload {
  openId: string;
  unionId?: string;
  nickname: string;
  avatarUrl: string;
  provider: 'wechat_open' | 'wechat_mp' | 'dev_simulator';
  iat: number;
  exp: number;
}

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input)
    .toString('base64')
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replace(/=+$/g, '');
}

/**
 * Signs a compact HS256 JWT for WeChat session handoff without extra runtime deps.
 */
export function signWechatSessionJwt(
  payload: Omit<WechatSessionPayload, 'iat' | 'exp'>,
  ttlSeconds = 60 * 60 * 24 * 7,
): string {
  const secret = process.env.PAYLOAD_SECRET || 'dev-only-insecure-secret-change-me';
  const now = Math.floor(Date.now() / 1000);
  const fullPayload: WechatSessionPayload = {
    ...payload,
    iat: now,
    exp: now + ttlSeconds,
  };

  const headerSegment = base64UrlEncode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payloadSegment = base64UrlEncode(JSON.stringify(fullPayload));
  const signature = crypto
    .createHmac('sha256', secret)
    .update(`${headerSegment}.${payloadSegment}`)
    .digest();

  return `${headerSegment}.${payloadSegment}.${base64UrlEncode(signature)}`;
}

/**
 * Builds standard WeChat Open Platform Web QR Login URL
 * https://open.weixin.qq.com/connect/qrconnect
 */
export function buildWechatOpenQrUrl(state: string, redirectUri?: string): string | null {
  const appId = process.env.WECHAT_OPEN_APP_ID;
  const callback = redirectUri || process.env.WECHAT_CALLBACK_URL;
  if (!appId || !callback) return null;

  const params = new URLSearchParams({
    appid: appId,
    redirect_uri: callback,
    response_type: 'code',
    scope: 'snsapi_login',
    state,
  });
  return `https://open.weixin.qq.com/connect/qrconnect?${params.toString()}#wechat_redirect`;
}

/**
 * Builds standard WeChat Service Account (Official Account) H5 OAuth URL
 * https://open.weixin.qq.com/connect/oauth2/authorize
 */
export function buildWechatMpOAuthUrl(state: string, redirectUri?: string): string | null {
  const appId = process.env.WECHAT_MP_APP_ID;
  const callback = redirectUri || process.env.WECHAT_CALLBACK_URL;
  if (!appId || !callback) return null;

  const params = new URLSearchParams({
    appid: appId,
    redirect_uri: callback,
    response_type: 'code',
    scope: 'snsapi_userinfo',
    state,
  });
  return `https://open.weixin.qq.com/connect/oauth2/authorize?${params.toString()}#wechat_redirect`;
}

export const wechatAuthEndpoints: Endpoint[] = [
  {
    path: '/wechat/authorize',
    method: 'get',
    handler: async (req) => {
      const url = new URL(req.url ?? 'http://localhost:3001/api/wechat/authorize');
      const mode = url.searchParams.get('mode') === 'mp' ? 'mp' : 'open';
      const returnTo = url.searchParams.get('returnTo') || '/';
      const state = base64UrlEncode(
        JSON.stringify({ nonce: crypto.randomBytes(8).toString('hex'), mode, returnTo }),
      );

      const authorizeUrl =
        mode === 'mp' ? buildWechatMpOAuthUrl(state) : buildWechatOpenQrUrl(state);

      if (!authorizeUrl) {
        return Response.json({
          configured: false,
          mode,
          message:
            'WECHAT_OPEN_APP_ID / WECHAT_MP_APP_ID not configured. Local dev simulator login is available on the frontend.',
        });
      }

      return Response.json({
        configured: true,
        mode,
        state,
        authorizeUrl,
      });
    },
  },
  {
    path: '/wechat/callback',
    method: 'get',
    handler: async (req) => {
      const url = new URL(req.url ?? 'http://localhost:3001/api/wechat/callback');
      const code = url.searchParams.get('code');
      const mode = url.searchParams.get('mode') === 'mp' ? 'mp' : 'open';

      if (!code) {
        return Response.json({ error: 'Missing OAuth authorization code' }, { status: 400 });
      }

      const appId =
        mode === 'mp' ? process.env.WECHAT_MP_APP_ID : process.env.WECHAT_OPEN_APP_ID;
      const appSecret =
        mode === 'mp' ? process.env.WECHAT_MP_APP_SECRET : process.env.WECHAT_OPEN_APP_SECRET;

      if (!appId || !appSecret) {
        return Response.json(
          { error: 'WeChat OAuth credentials are not configured on CMS server' },
          { status: 503 },
        );
      }

      try {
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
          return Response.json(
            { error: tokenJson.errmsg || 'WeChat token exchange failed', errcode: tokenJson.errcode },
            { status: 400 },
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
        const sessionToken = signWechatSessionJwt({
          openId,
          unionId: profile.unionid || tokenJson.unionid,
          nickname,
          avatarUrl,
          provider: mode === 'mp' ? 'wechat_mp' : 'wechat_open',
        });

        const frontendReturnBase =
          process.env.WEB_PUBLIC_URL || 'http://localhost:4321';
        const redirectTarget = new URL('/submit/', frontendReturnBase);
        redirectTarget.searchParams.set('wechat_token', sessionToken);
        redirectTarget.searchParams.set('nickname', nickname);
        redirectTarget.searchParams.set('openid', openId);
        if (avatarUrl) redirectTarget.searchParams.set('avatar', avatarUrl);

        return new Response(null, {
          status: 302,
          headers: {
            Location: redirectTarget.toString(),
            'Set-Cookie': `app_picks_wx_session=${sessionToken}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800`,
          },
        });
      } catch (err) {
        return Response.json(
          { error: err instanceof Error ? err.message : 'Unexpected WeChat OAuth error' },
          { status: 500 },
        );
      }
    },
  },
];
