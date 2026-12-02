import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { ALL_PLATFORMS, type PlatformOS } from '@app-picks/shared';
import { SITE_TARGET, formatOsDescription, formatOsLabel, siteConfig } from '../../config/sites.js';
import { getAppsByPlatform } from '../../lib/cms.js';

export function getStaticPaths() {
  return ALL_PLATFORMS.map((os) => ({ params: { os } }));
}

export const GET: APIRoute = async ({ params }) => {
  const os = params.os as PlatformOS;
  const osLabel = formatOsLabel(os);
  const apps = await getAppsByPlatform(os);
  const sorted = [...apps].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  return rss({
    title:
      SITE_TARGET === 'cn'
        ? `${siteConfig.siteName} · ${osLabel} 专区`
        : `${siteConfig.siteName} — ${osLabel} Picks`,
    description: formatOsDescription(os),
    site: siteConfig.siteUrl,
    items: sorted.map((app) => ({
      title: `${app.name} — ${app.subtitle}`,
      description: app.tldr,
      pubDate: new Date(app.updatedAt),
      link: `/app/${app.slug}/`,
      categories: [os, app.categorySlug],
    })),
    customData: `<language>${siteConfig.lang}</language>`,
  });
};
