import type { APIRoute } from 'astro';
import { SITE_TARGET, formatOsLabel, siteConfig } from '../config/sites.js';
import { getApps } from '../lib/cms.js';

export const GET: APIRoute = async () => {
  const isCn = SITE_TARGET === 'cn';
  const apps = (await getApps()).filter((a) => a.openSource);
  const lines: string[] = [
    isCn ? `# 开源免费软件精选 — ${siteConfig.siteName}` : `# Open-Source Software Picks — ${siteConfig.siteName}`,
    '',
    `- Canonical HTML: ${siteConfig.siteUrl}/open-source/`,
    `- RSS Feed: ${siteConfig.siteUrl}/open-source/rss.xml`,
    '',
    isCn ? '| 软件 | 开源协议 | 支持平台 | 简介 |' : '| App | License | Platforms | Summary |',
    '| --- | --- | --- | --- |',
    ...apps.map(
      (a) =>
        `| [${a.name}](${siteConfig.siteUrl}/app/${a.slug}.md) | ${a.license} | ${a.platforms.map(formatOsLabel).join('/')} | ${a.tldr} |`,
    ),
    '',
  ];
  return new Response(lines.join('\n'), {
    status: 200,
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
