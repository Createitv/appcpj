import type { APIRoute } from 'astro';
import { SITE_TARGET, formatOsLabel, siteConfig } from '../config/sites.js';
import { getAiApps } from '../lib/cms.js';

export const GET: APIRoute = async () => {
  const isCn = SITE_TARGET === 'cn';
  const apps = await getAiApps();
  const lines: string[] = [
    isCn ? `# AI 产品与本地大模型精选 — ${siteConfig.siteName}` : `# AI Tools & Local LLM Directory — ${siteConfig.siteName}`,
    '',
    `> Canonical HTML: ${siteConfig.siteUrl}/ai/`,
    '',
    isCn
      ? '| 软件 | 核心能力 | 开源 | 收费模式 | 支持平台 |'
      : '| App | Capabilities | Open Source | Pricing | Platforms |',
    '| --- | --- | --- | --- | --- |',
  ];

  for (const app of apps) {
    lines.push(
      `| [${app.name}](${siteConfig.siteUrl}/app/${app.slug}/) | ${(app.aiCapabilities ?? []).join(', ') || app.subtitle} | ${app.openSource ? (isCn ? '是' : 'Yes') : isCn ? '否' : 'No'} | ${app.pricingLabel} | ${app.platforms.map(formatOsLabel).join('/')} |`,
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
