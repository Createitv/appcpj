import type { APIRoute } from 'astro';
import { SITE_TARGET, formatOsLabel, siteConfig } from '../config/sites.js';
import { getDataset } from '../lib/cms.js';

export const GET: APIRoute = async () => {
  const isCn = SITE_TARGET === 'cn';
  const { apps, topics, tutorialSeries } = await getDataset();
  const sorted = [...apps].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  const lines: string[] = [
    `# ${siteConfig.siteName} — ${siteConfig.siteTagline}`,
    '',
    `> ${siteConfig.description}`,
    '',
    `- Canonical HTML: ${siteConfig.siteUrl}/`,
    `- Full AI Corpus: ${siteConfig.siteUrl}/llms-full.txt`,
    `- AI Tools Hub: ${siteConfig.siteUrl}/ai.md`,
    `- Browser Extensions Hub: ${siteConfig.siteUrl}/extensions.md`,
    `- Clean Install Pack: ${siteConfig.siteUrl}/install-pack.md`,
    `- Software Alternatives: ${siteConfig.siteUrl}/alternatives.md`,
    `- Head-to-Head Comparisons: ${siteConfig.siteUrl}/vs.md`,
    '',
    isCn ? '## 最新实测软件列表' : '## Latest Verified Software Reviews',
    '',
    isCn ? '| 软件 | 平台 | 开源 | 收费模式 | 一句话结论 |' : '| App | Platforms | Open Source | Pricing | Verdict |',
    '| --- | --- | --- | --- | --- |',
    ...sorted.map(
      (app) =>
        `| [${app.name}](${siteConfig.siteUrl}/app/${app.slug}.md) | ${app.platforms.map(formatOsLabel).join('/')} | ${app.openSource ? (isCn ? '是' : 'Yes') : isCn ? '否' : 'No'} | ${app.pricingLabel} | ${app.tldr} |`,
    ),
    '',
    isCn ? '## 精选合集' : '## Curated Collections',
    '',
    ...topics.map((t) => `- [${t.title}](${siteConfig.siteUrl}/collections/${t.slug}.md)`),
    '',
    isCn ? '## 系列视频教程' : '## Video Tutorial Series',
    '',
    ...tutorialSeries.map((s) => `- [${s.title}](${siteConfig.siteUrl}/tutorials/${s.slug}/) (${s.episodes.length} eps)`),
    '',
  ];

  return new Response(lines.join('\n'), {
    status: 200,
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
