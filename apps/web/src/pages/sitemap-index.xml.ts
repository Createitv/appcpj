import type { APIRoute } from 'astro';
import { siteConfig } from '../config/sites.js';
import { getApps } from '../lib/cms.js';

export const GET: APIRoute = async () => {
  const apps = await getApps();
  const latestMod =
    apps.map((a) => a.updatedAt).sort().at(-1) ?? new Date().toISOString().slice(0, 10);

  const sitemaps = [
    `${siteConfig.siteUrl}/sitemap-apps.xml`,
    `${siteConfig.siteUrl}/sitemap-topics.xml`,
    `${siteConfig.siteUrl}/sitemap-videos.xml`,
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemaps
  .map(
    (loc) => `  <sitemap>
    <loc>${loc}</loc>
    <lastmod>${latestMod}</lastmod>
  </sitemap>`,
  )
  .join('\n')}
</sitemapindex>
`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
