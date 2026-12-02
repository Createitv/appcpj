import type { APIRoute } from 'astro';
import { getCommercialAlternativeGuides } from '@app-picks/shared';
import { SITE_TARGET, formatOsLabel, siteConfig } from '../../config/sites.js';
import { getAlternativesForApp, getApps } from '../../lib/cms.js';

export async function getStaticPaths() {
  const [apps, guides] = await Promise.all([
    getApps(),
    Promise.resolve(getCommercialAlternativeGuides(SITE_TARGET)),
  ]);
  const guideSlugs = new Set(guides.map((g) => g.slug));
  return [
    ...guides.map((g) => ({ params: { slug: g.slug } })),
    ...apps.filter((a) => !guideSlugs.has(a.slug)).map((a) => ({ params: { slug: a.slug } })),
  ];
}

export const GET: APIRoute = async ({ params }) => {
  const slug = params.slug || '';
  const isCn = SITE_TARGET === 'cn';
  const guides = getCommercialAlternativeGuides(SITE_TARGET);
  const guide = guides.find((g) => g.slug === slug);

  if (guide) {
    const lines: string[] = [
      `# ${guide.title}`,
      '',
      `> ${guide.tldr}`,
      '',
      `- Canonical HTML: ${siteConfig.siteUrl}/alternatives/${guide.slug}/`,
      '',
      isCn ? '## 对比矩阵' : '## Comparison Matrix',
      '',
      isCn ? '| 软件 | 收费模式 | 开源 | 无广告 | 平台 | 亮点 |' : '| App | Pricing | Open Source | Ad-Free | Platforms | Highlight |',
      '| --- | --- | --- | --- | --- | --- |',
      ...guide.comparisonRows.map(
        (r) =>
          `| ${r.name} | ${r.pricing} | ${r.openSource ? (isCn ? '是' : 'Yes') : isCn ? '否' : 'No'} | ${r.adFree ? (isCn ? '是' : 'Yes') : isCn ? '否' : 'No'} | ${r.platforms} | ${r.highlight} |`,
      ),
      '',
      isCn ? '## 常见问题' : '## FAQ',
      '',
      ...guide.faqs.flatMap((f) => [`### ${f.question}`, '', f.answer, '']),
    ];
    return new Response(lines.join('\n'), {
      status: 200,
      headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
    });
  }

  const apps = await getApps();
  const app = apps.find((a) => a.slug === slug);
  if (!app) {
    return new Response('# Not Found\n', { status: 404 });
  }
  const alts = await getAlternativesForApp(app);
  const peers = [app, ...alts];
  const lines: string[] = [
    `# ${app.name} ${isCn ? '同类平替对比' : 'Alternatives'}`,
    '',
    `> ${app.tldr}`,
    '',
    `- Canonical HTML: ${siteConfig.siteUrl}/alternatives/${app.slug}/`,
    '',
    isCn ? '| 软件 | 收费模式 | 开源 | 无广告 | 平台 | 评分 |' : '| App | Pricing | Open Source | Ad-Free | Platforms | Rating |',
    '| --- | --- | --- | --- | --- | --- |',
    ...peers.map(
      (p) =>
        `| ${p.name} | ${p.pricingLabel} | ${p.openSource ? (isCn ? '是' : 'Yes') : isCn ? '否' : 'No'} | ${p.adFree ? (isCn ? '是' : 'Yes') : isCn ? '否' : 'No'} | ${p.platforms.map(formatOsLabel).join('/')} | ${p.rating.toFixed(1)} |`,
    ),
    '',
  ];
  return new Response(lines.join('\n'), {
    status: 200,
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
