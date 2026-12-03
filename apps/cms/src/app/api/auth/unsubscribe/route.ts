import { handleUnsubscribeRequest } from '@/lib/member-auth';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(request: Request): Promise<Response> {
  try {
    return await handleUnsubscribeRequest(request);
  } catch (err) {
    console.error('[auth/unsubscribe] GET error:', err);
    return new Response('Internal server error', {
      status: 500,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }
}

export async function POST(request: Request): Promise<Response> {
  try {
    return await handleUnsubscribeRequest(request);
  } catch (err) {
    console.error('[auth/unsubscribe] POST error:', err);
    return new Response('Internal server error', {
      status: 500,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }
}
