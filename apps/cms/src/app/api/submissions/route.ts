import {
  handleSubmissionsGetRequest,
  handleSubmissionsPostRequest,
} from '@/lib/member-auth';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(request: Request): Promise<Response> {
  try {
    return await handleSubmissionsGetRequest(request);
  } catch (err) {
    console.error('[submissions:GET] error:', err);
    return Response.json(
      { ok: false, error: 'Internal server error' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } },
    );
  }
}

export async function POST(request: Request): Promise<Response> {
  try {
    return await handleSubmissionsPostRequest(request);
  } catch (err) {
    console.error('[submissions:POST] error:', err);
    return Response.json(
      { ok: false, error: 'Internal server error' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } },
    );
  }
}
