import type { APIRoute, GetStaticPaths } from 'astro';
import { SITE_TARGET } from '../config/sites.js';

function resolveIndexNowKey(): string {
  const fromMeta = (import.meta.env as Record<string, string | undefined>).PUBLIC_INDEXNOW_KEY;
  const fromProc = typeof process !== 'undefined' ? process.env.PUBLIC_INDEXNOW_KEY : undefined;
  const siteRegion =
    (import.meta.env as Record<string, string | undefined>).SITE_REGION ||
    (typeof process !== 'undefined' ? process.env.SITE_REGION : undefined) ||
    '';
  const explicit = (fromMeta || fromProc || '').trim();
  if (explicit) return explicit;
  return SITE_TARGET === 'cn' && siteRegion.trim() !== 'global'
    ? 'appcpj8f4e2b91c7d34a60b5e192837465abcd'
    : '';
}

export const getStaticPaths: GetStaticPaths = () => {
  const key = resolveIndexNowKey();
  if (!key) return [];
  return [{ params: { indexnow: key } }];
};

export const GET: APIRoute = ({ params }) => {
  const key = params.indexnow || resolveIndexNowKey();
  return new Response(key, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
};
