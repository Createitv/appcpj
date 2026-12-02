import type { APIRoute } from 'astro';
import { SITE_TARGET, formatOsLabel, siteConfig } from '../../config/sites.js';
import { getDataset, getTopics } from '../../lib/cms.js';

export async function getStaticPaths() {
  const topics = await getTopics();
  return topics.map((t) => ({ params: { slug: t.slug } }));
}

export const GET: APIRoute = async ({ params }) => {
  const isCn = SITE_TARGET === 'cn';
  const { apps, topics } = await getDataset();
  const topic = topics.find((t) => t.slug === params.slug);
  if (!topic) {
    return new Response('# Not Found\n', { status: 404 });
  }
  const appsBySlug = new Map(apps.map((a) => [a.slug, a]));
  const topicApps = topic.appSlugs
    .map((s) => appsBySlug.get(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const lines: string[] = [
    `# ${topic.title}`,
    '',
    `> ${topic.tldr}`,
    '',
    `- Canonical HTML: ${siteConfig.siteUrl}/collections/${topic.slug}/`,
    `- Updated: ${topic.updatedAt}`,
    '',
    topic.description,
    '',
    isCn ? '| 软件 | 平台 | 收费模式 | 简介 |' : '| App | Platforms | Pricing | Summary |',
    '| --- | --- | --- | --- |',
    ...topicApps.map(
      (a) =>
        `| [${a.name}](${siteConfig.siteUrl}/app/${a.slug}.md) | ${a.platforms.map(formatOsLabel).join('/')} | ${a.pricingLabel} | ${a.tldr} |`,
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    status: 200,
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
