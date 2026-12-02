import type { APIRoute, GetStaticPaths } from 'astro';
import { siteConfig } from '../../config/sites.js';
import { getAlternativesForApp, getApps, getCategoryBySlug } from '../../lib/cms.js';
import { renderAppMarkdownTwin } from '../../lib/markdown-twin.js';

export const getStaticPaths: GetStaticPaths = async () => {
  const apps = await getApps();
  return apps.map((app) => ({
    params: { slug: app.slug },
  }));
};

export const GET: APIRoute = async ({ params }) => {
  const slug = params.slug ?? '';
  const apps = await getApps();
  const app = apps.find((a) => a.slug === slug);

  if (!app) {
    return new Response('Not Found', { status: 404 });
  }

  const [category, alternatives] = await Promise.all([
    getCategoryBySlug(app.categorySlug),
    getAlternativesForApp(app),
  ]);

  const markdown = renderAppMarkdownTwin(app, category, alternatives, siteConfig);

  return new Response(markdown, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  });
};
