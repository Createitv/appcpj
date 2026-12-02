import type { APIRoute } from 'astro';
import { siteConfig } from '../config/sites.js';
import { getApps } from '../lib/cms.js';

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export const GET: APIRoute = async () => {
  const apps = await getApps();
  const videoApps = apps.filter((a) => Boolean(a.video));

  const urls = videoApps.map((app) => {
    const video = app.video!;
    const thumbLoc = video.thumbnailUrl.startsWith('http')
      ? video.thumbnailUrl
      : `${siteConfig.siteUrl}${video.thumbnailUrl}`;

    return `  <url>
    <loc>${siteConfig.siteUrl}/app/${app.slug}/</loc>
    <video:video>
      <video:thumbnail_loc>${escapeXml(thumbLoc)}</video:thumbnail_loc>
      <video:title>${escapeXml(video.title)}</video:title>
      <video:description>${escapeXml(video.description)}</video:description>
      <video:player_loc>${escapeXml(video.embedUrl)}</video:player_loc>
      <video:publication_date>${escapeXml(video.uploadDate)}</video:publication_date>
    </video:video>
  </url>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${urls.join('\n')}
</urlset>
`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
