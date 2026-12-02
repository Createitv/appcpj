import { handleProfileUpdateRequest } from '@/lib/member-auth';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function PATCH(request: Request): Promise<Response> {
  try {
    return await handleProfileUpdateRequest(request);
  } catch (err) {
    console.error('[auth/profile] error:', err);
    return Response.json(
      { ok: false, error: 'Internal server error' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } },
    );
  }
}
