import { handleGoogleCallbackRequest } from '@/lib/member-auth';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(request: Request): Promise<Response> {
  try {
    return await handleGoogleCallbackRequest(request);
  } catch (err) {
    console.error('[auth/google/callback] error:', err);
    const fallbackOrigin = (process.env.WEB_PUBLIC_URL || 'https://appcpj.com').replace(/\/+$/, '');
    const target = new URL('/', fallbackOrigin);
    target.searchParams.set('authError', 'Google 登录服务暂时不可用，请稍后重试');
    return new Response(null, {
      status: 302,
      headers: {
        Location: target.toString(),
        'Cache-Control': 'no-store',
      },
    });
  }
}
