import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { siteConfig } from '../config/sites.js';
import { getApps } from '../lib/cms.js';

export const GET: APIRoute = async () => {
  const apps = await getApps();
  const sorted = [...apps].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  return rss({
    title: siteConfig.siteName,
    description: siteConfig.description,
    site: siteConfig.siteUrl,
    items: sorted.map((app) => ({
      title: `${app.name} — ${app.subtitle}`,
      description: app.tldr,
      pubDate: new Date(app.updatedAt),
      link: `/app/${app.slug}/`,
      categories: [app.categorySlug, ...app.platforms],
    })),
    customData: `<language>${siteConfig.lang}</language>`,
  });
};
