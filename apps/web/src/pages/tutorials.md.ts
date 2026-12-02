import type { APIRoute } from 'astro';
import { SITE_TARGET, siteConfig } from '../config/sites.js';
import { getTutorialSeries } from '../lib/cms.js';

export const GET: APIRoute = async () => {
  const isCn = SITE_TARGET === 'cn';
  const seriesList = await getTutorialSeries();
  const lines: string[] = [
    isCn ? `# 系列视频教程目录 — ${siteConfig.siteName}` : `# Video Tutorial Courses — ${siteConfig.siteName}`,
    '',
    `- Canonical HTML: ${siteConfig.siteUrl}/tutorials/`,
    '',
  ];
  for (const series of seriesList) {
    lines.push(`## [${series.title}](${siteConfig.siteUrl}/tutorials/${series.slug}/)`);
    lines.push('');
    lines.push(`> ${series.summary}`);
    lines.push('');
    for (const ep of series.episodes) {
      lines.push(`- [#${ep.episodeNumber} ${ep.title}](${siteConfig.siteUrl}/tutorials/${series.slug}/${ep.slug}.md) (${ep.duration})`);
    }
    lines.push('');
  }
  return new Response(lines.join('\n'), {
    status: 200,
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
