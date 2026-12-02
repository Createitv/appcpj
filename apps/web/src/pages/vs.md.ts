import type { APIRoute } from 'astro';
import { getVsComparisons } from '@app-picks/shared';
import { SITE_TARGET, siteConfig } from '../config/sites.js';

export const GET: APIRoute = async () => {
  const isCn = SITE_TARGET === 'cn';
  const list = getVsComparisons(SITE_TARGET);
  const lines: string[] = [
    isCn ? `# A vs B 软件深度横向对比中心 — ${siteConfig.siteName}` : `# Head-to-Head Software Comparisons — ${siteConfig.siteName}`,
    '',
    `> Canonical HTML: ${siteConfig.siteUrl}/vs/`,
    '',
  ];
  for (const item of list) {
    lines.push(`## [${item.title}](${siteConfig.siteUrl}/vs/${item.pair}/)`);
    lines.push('');
    lines.push(`> ${item.tldr}`);
    lines.push('');
    lines.push(`- Markdown: ${siteConfig.siteUrl}/vs/${item.pair}.md`);
    lines.push('');
  }
  return new Response(lines.join('\n'), {
    status: 200,
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
