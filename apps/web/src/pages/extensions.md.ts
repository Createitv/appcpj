import type { APIRoute } from 'astro';
import { SITE_TARGET, siteConfig } from '../config/sites.js';
import { getExtensionApps } from '../lib/cms.js';

export const GET: APIRoute = async () => {
  const isCn = SITE_TARGET === 'cn';
  const apps = await getExtensionApps();
  const lines: string[] = [
    isCn ? `# 浏览器插件精选 — ${siteConfig.siteName}` : `# Browser Extensions Directory — ${siteConfig.siteName}`,
    '',
    `> Canonical HTML: ${siteConfig.siteUrl}/extensions/`,
    '',
    isCn
      ? '| 插件名称 | 兼容浏览器 | 开源 | 授权协议 | 评分 |'
      : '| Extension | Browsers | Open Source | License | Rating |',
    '| --- | --- | --- | --- | --- |',
  ];

  for (const app of apps) {
    const browsers = (app.browsers && app.browsers.length > 0 ? app.browsers : ['chrome', 'edge', 'firefox'])
      .map((b) => b.toUpperCase())
      .join('/');
    lines.push(
      `| [${app.name}](${siteConfig.siteUrl}/app/${app.slug}/) | ${browsers} | ${app.openSource ? (isCn ? '是' : 'Yes') : isCn ? '否' : 'No'} | ${app.license} | ${app.rating.toFixed(1)} |`,
    );
  }
  lines.push('');
  for (const app of apps) {
    lines.push(`## ${app.name} — ${app.subtitle}`);
    lines.push('');
    lines.push(app.tldr);
    lines.push('');
    lines.push(`- HTML: ${siteConfig.siteUrl}/app/${app.slug}/`);
    lines.push(`- Markdown: ${siteConfig.siteUrl}/app/${app.slug}.md`);
    lines.push('');
  }

  return new Response(lines.join('\n'), {
    status: 200,
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
