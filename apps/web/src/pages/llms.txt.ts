import type { APIRoute } from 'astro';
import { siteConfig } from '../config/sites.js';
import {
  getAllOsCategoryPairs,
  getAlternativesForApp,
  getDataset,
} from '../lib/cms.js';
import { renderLlmsTxt } from '../lib/markdown-twin.js';

export const GET: APIRoute = async () => {
  const [dataset, osCategoryPairs] = await Promise.all([
    getDataset(),
    getAllOsCategoryPairs(),
  ]);

  const alternativesMap = new Map();
  for (const app of dataset.apps) {
    alternativesMap.set(app.slug, await getAlternativesForApp(app));
  }

  const content = renderLlmsTxt(dataset, osCategoryPairs, alternativesMap, siteConfig);

  return new Response(content, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
