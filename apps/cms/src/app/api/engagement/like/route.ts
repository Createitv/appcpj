import { handleLikeRequest } from '@/lib/engagement';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function POST(request: Request): Promise<Response> {
  try {
    return await handleLikeRequest(request);
  } catch (err) {
    console.error('[engagement/like] error:', err);
    return Response.json(
      { ok: false, error: 'Internal server error' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } },
    );
  }
}
