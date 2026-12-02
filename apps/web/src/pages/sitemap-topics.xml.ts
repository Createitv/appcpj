import type { APIRoute } from 'astro';
import {
  ALL_PLATFORMS,
  getCommercialAlternativeGuides,
  getVsComparisons,
} from '@app-picks/shared';
import { SITE_TARGET, siteConfig } from '../config/sites.js';
import {
  getAllOsCategoryPairs,
  getAlternativesForApp,
  getDataset,
} from '../lib/cms.js';
import {
  isAlternativesIndexable,
  isOsCategoryIndexable,
} from '../lib/seo-gates.js';

export const GET: APIRoute = async () => {
  const [{ apps, topics, tutorialSeries }, osCategoryPairs] = await Promise.all([
    getDataset(),
    getAllOsCategoryPairs(),
  ]);

  const commercialGuides = getCommercialAlternativeGuides(SITE_TARGET);
  const commercialSlugs = new Set(commercialGuides.map((g) => g.slug));
  const vsComparisons = getVsComparisons(SITE_TARGET);

  const latestMod =
    apps.map((a) => a.updatedAt).sort().at(-1) ?? new Date().toISOString().slice(0, 10);

  const entries: Array<{ loc: string; lastmod: string; priority: string }> = [
    { loc: `${siteConfig.siteUrl}/`, lastmod: latestMod, priority: '1.0' },
    { loc: `${siteConfig.siteUrl}/ai/`, lastmod: latestMod, priority: '0.95' },
    { loc: `${siteConfig.siteUrl}/extensions/`, lastmod: latestMod, priority: '0.95' },
    { loc: `${siteConfig.siteUrl}/install-pack/`, lastmod: latestMod, priority: '0.9' },
    { loc: `${siteConfig.siteUrl}/alternatives/`, lastmod: latestMod, priority: '0.9' },
    { loc: `${siteConfig.siteUrl}/vs/`, lastmod: latestMod, priority: '0.9' },
    { loc: `${siteConfig.siteUrl}/tutorials/`, lastmod: latestMod, priority: '0.9' },
    { loc: `${siteConfig.siteUrl}/open-source/`, lastmod: latestMod, priority: '0.85' },
    { loc: `${siteConfig.siteUrl}/videos/`, lastmod: latestMod, priority: '0.8' },
  ];

  for (const series of tutorialSeries) {
    entries.push({
      loc: `${siteConfig.siteUrl}/tutorials/${series.slug}/`,
      lastmod: series.updatedAt,
      priority: '0.85',
    });
  }

  for (const os of ALL_PLATFORMS) {
    entries.push({
      loc: `${siteConfig.siteUrl}/${os}/`,
      lastmod: latestMod,
      priority: '0.85',
    });
  }

  for (const topic of topics) {
    entries.push({
      loc: `${siteConfig.siteUrl}/collections/${topic.slug}/`,
      lastmod: topic.updatedAt,
      priority: '0.85',
    });
  }

  for (const guide of commercialGuides) {
    entries.push({
      loc: `${siteConfig.siteUrl}/alternatives/${guide.slug}/`,
      lastmod: guide.updatedAt,
      priority: '0.85',
    });
  }

  for (const vs of vsComparisons) {
    entries.push({
      loc: `${siteConfig.siteUrl}/vs/${vs.pair}/`,
      lastmod: vs.updatedAt,
      priority: '0.85',
    });
  }

  // Layer 4 Anti-Thin-Content Gate: ONLY >= 3 apps enter Sitemap
  for (const pair of osCategoryPairs) {
    if (isOsCategoryIndexable(pair.apps.length)) {
      entries.push({
        loc: `${siteConfig.siteUrl}/${pair.os}/${pair.category.slug}/`,
        lastmod: latestMod,
        priority: '0.75',
      });
    }
  }

  // Layer 4 Anti-Thin-Content Gate: ONLY >= 2 alternatives enter Sitemap
  for (const app of apps) {
    if (commercialSlugs.has(app.slug)) continue;
    const alts = await getAlternativesForApp(app);
    if (isAlternativesIndexable(alts.length)) {
      entries.push({
        loc: `${siteConfig.siteUrl}/alternatives/${app.slug}/`,
        lastmod: app.updatedAt,
        priority: '0.75',
      });
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${entry.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
