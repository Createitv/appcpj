import { handleGithubCallbackRequest } from '@/lib/member-auth';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(request: Request): Promise<Response> {
  try {
    return await handleGithubCallbackRequest(request);
  } catch (err) {
    console.error('[auth/github/callback] error:', err);
    return Response.json(
      { ok: false, error: 'Internal server error' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } },
    );
  }
}
