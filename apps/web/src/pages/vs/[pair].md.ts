import type { APIRoute } from 'astro';
import { getVsComparisons } from '@app-picks/shared';
import { SITE_TARGET, siteConfig } from '../../config/sites.js';

export async function getStaticPaths() {
  return getVsComparisons(SITE_TARGET).map((item) => ({
    params: { pair: item.pair },
  }));
}

export const GET: APIRoute = async ({ params }) => {
  const isCn = SITE_TARGET === 'cn';
  const item = getVsComparisons(SITE_TARGET).find((v) => v.pair === params.pair);
  if (!item) {
    return new Response('# Not Found\n', { status: 404 });
  }

  const lines: string[] = [
    `# ${item.title}`,
    '',
    `> ${item.tldr}`,
    '',
    `- Canonical HTML: ${siteConfig.siteUrl}/vs/${item.pair}/`,
    `- Updated: ${item.updatedAt}`,
    '',
    isCn ? '## 8 维实测对比矩阵' : '## 8-Dimension Comparison Matrix',
    '',
    `| ${isCn ? '维度' : 'Dimension'} | ${item.appAName} | ${item.appBName} |`,
    '| --- | --- | --- |',
    ...item.dimensions.map((d) => `| ${d.dimension} | ${d.appA} | ${d.appB} |`),
    '',
    isCn ? `## 选 ${item.appAName} 如果你…` : `## Pick ${item.appAName} if…`,
    ...item.chooseAIf.map((x) => `- ${x}`),
    '',
    isCn ? `## 选 ${item.appBName} 如果你…` : `## Pick ${item.appBName} if…`,
    ...item.chooseBIf.map((x) => `- ${x}`),
    '',
    `## ${isCn ? '编辑部结论' : 'Verdict'}`,
    '',
    item.verdict,
    '',
    `## ${isCn ? '常见问题' : 'FAQ'}`,
    '',
    ...item.faqs.flatMap((f) => [`### ${f.question}`, '', f.answer, '']),
  ];

  return new Response(lines.join('\n'), {
    status: 200,
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
