import { handleGoogleStartRequest } from '@/lib/member-auth';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(request: Request): Promise<Response> {
  try {
    return await handleGoogleStartRequest(request);
  } catch (err) {
    console.error('[auth/google/start] error:', err);
    return Response.json(
      { ok: false, error: 'Internal server error' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } },
    );
  }
}
