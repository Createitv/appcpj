import type { APIRoute } from 'astro';
import { siteConfig } from '../config/sites.js';
import { getApps } from '../lib/cms.js';

export const GET: APIRoute = async () => {
  const apps = await getApps();

  const urls = apps.map(
    (app) => `  <url>
    <loc>${siteConfig.siteUrl}/app/${app.slug}/</loc>
    <lastmod>${app.updatedAt}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>`,
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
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
