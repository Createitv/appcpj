import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { SITE_TARGET, siteConfig } from '../../config/sites.js';
import { getAiApps } from '../../lib/cms.js';

export const GET: APIRoute = async () => {
  const isCn = SITE_TARGET === 'cn';
  const apps = await getAiApps();
  const sorted = [...apps].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  return rss({
    title: isCn ? `${siteConfig.siteName} · AI 产品精选` : `${siteConfig.siteName} — AI Tools`,
    description: isCn
      ? '最新实测开源与本地离线 AI 工具、多模型客户端评测订阅。'
      : 'Latest hands-on reviews of local-first and open-source AI tools.',
    site: siteConfig.siteUrl,
    items: sorted.map((app) => ({
      title: `${app.name} — ${app.subtitle}`,
      description: app.tldr,
      pubDate: new Date(app.updatedAt),
      link: `/app/${app.slug}/`,
      categories: ['ai', ...app.platforms],
    })),
    customData: `<language>${siteConfig.lang}</language>`,
  });
};
