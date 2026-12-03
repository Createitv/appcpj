import { handleEmailBindRequest } from '@/lib/member-auth';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function POST(request: Request): Promise<Response> {
  try {
    return await handleEmailBindRequest(request);
  } catch (err) {
    console.error('[auth/email/bind] error:', err);
    return Response.json(
      { ok: false, error: 'Internal server error' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } },
    );
  }
}
