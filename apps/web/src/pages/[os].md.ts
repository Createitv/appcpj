import type { APIRoute } from 'astro';
import { ALL_PLATFORMS, type PlatformOS } from '@app-picks/shared';
import { SITE_TARGET, formatOsDescription, formatOsLabel, siteConfig } from '../config/sites.js';
import { getAppsByPlatform } from '../lib/cms.js';

export function getStaticPaths() {
  return ALL_PLATFORMS.map((os) => ({ params: { os } }));
}

export const GET: APIRoute = async ({ params }) => {
  const os = params.os as PlatformOS;
  const isCn = SITE_TARGET === 'cn';
  const osLabel = formatOsLabel(os);
  const apps = await getAppsByPlatform(os);
  const lines: string[] = [
    isCn ? `# ${osLabel} 纯净开源软件精选 — ${siteConfig.siteName}` : `# ${osLabel} Open-Source & Ad-Free Software — ${siteConfig.siteName}`,
    '',
    `> ${formatOsDescription(os)}`,
    '',
    `- Canonical HTML: ${siteConfig.siteUrl}/${os}/`,
    `- RSS Feed: ${siteConfig.siteUrl}/${os}/rss.xml`,
    '',
    isCn ? '| 软件 | 开源 | 收费模式 | 版本 | 一句话结论 |' : '| App | Open Source | Pricing | Version | Summary |',
    '| --- | --- | --- | --- | --- |',
    ...apps.map(
      (a) =>
        `| [${a.name}](${siteConfig.siteUrl}/app/${a.slug}.md) | ${a.openSource ? (isCn ? '是' : 'Yes') : isCn ? '否' : 'No'} | ${a.pricingLabel} | v${a.version} | ${a.tldr} |`,
    ),
    '',
  ];
  return new Response(lines.join('\n'), {
    status: 200,
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
