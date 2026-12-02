import { handleEmailResetPasswordRequest } from '@/lib/member-auth';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function POST(request: Request): Promise<Response> {
  try {
    return await handleEmailResetPasswordRequest(request);
  } catch (err) {
    console.error('[auth/email/reset-password] error:', err);
    return Response.json(
      { ok: false, error: 'Internal server error' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } },
    );
  }
}
