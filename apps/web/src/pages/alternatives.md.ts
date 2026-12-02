import type { APIRoute } from 'astro';
import { getCommercialAlternativeGuides } from '@app-picks/shared';
import { SITE_TARGET, siteConfig } from '../config/sites.js';

export const GET: APIRoute = async () => {
  const isCn = SITE_TARGET === 'cn';
  const guides = getCommercialAlternativeGuides(SITE_TARGET);
  const lines: string[] = [
    isCn ? `# 软件平替中心 — ${siteConfig.siteName}` : `# Software Alternatives Hub — ${siteConfig.siteName}`,
    '',
    `> Canonical HTML: ${siteConfig.siteUrl}/alternatives/`,
    '',
  ];

  for (const g of guides) {
    lines.push(`## [${g.title}](${siteConfig.siteUrl}/alternatives/${g.slug}/)`);
    lines.push('');
    lines.push(`> ${g.tldr}`);
    lines.push('');
    lines.push(`- Markdown: ${siteConfig.siteUrl}/alternatives/${g.slug}.md`);
    lines.push('');
  }

  return new Response(lines.join('\n'), {
    status: 200,
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
