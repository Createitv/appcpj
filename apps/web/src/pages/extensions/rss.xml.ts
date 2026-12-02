import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { SITE_TARGET, siteConfig } from '../../config/sites.js';
import { getExtensionApps } from '../../lib/cms.js';

export const GET: APIRoute = async () => {
  const isCn = SITE_TARGET === 'cn';
  const apps = await getExtensionApps();
  const sorted = [...apps].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  return rss({
    title: isCn ? `${siteConfig.siteName} · 浏览器插件精选` : `${siteConfig.siteName} — Browser Extensions`,
    description: isCn
      ? '最新实测 Chrome / Edge / Firefox / Safari 开源纯净浏览器扩展插件订阅。'
      : 'Latest hands-on reviews of open-source browser extensions.',
    site: siteConfig.siteUrl,
    items: sorted.map((app) => ({
      title: `${app.name} — ${app.subtitle}`,
      description: app.tldr,
      pubDate: new Date(app.updatedAt),
      link: `/app/${app.slug}/`,
      categories: ['extensions', ...(app.browsers ?? [])],
    })),
    customData: `<language>${siteConfig.lang}</language>`,
  });
};
