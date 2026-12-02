import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { SITE_TARGET, siteConfig, ui } from '../../config/sites.js';
import { getApps } from '../../lib/cms.js';

export const GET: APIRoute = async () => {
  const apps = (await getApps()).filter((a) => a.openSource);
  const sorted = [...apps].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  return rss({
    title:
      SITE_TARGET === 'cn'
        ? `${siteConfig.siteName} · 开源免费精选`
        : `${siteConfig.siteName} — Open Source`,
    description: ui.openSourcePageSubtitle,
    site: siteConfig.siteUrl,
    items: sorted.map((app) => ({
      title: `${app.name} — ${app.subtitle}`,
      description: app.tldr,
      pubDate: new Date(app.updatedAt),
      link: `/app/${app.slug}/`,
      categories: ['open-source', ...app.platforms],
    })),
    customData: `<language>${siteConfig.lang}</language>`,
  });
};
