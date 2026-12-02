import type { APIRoute } from 'astro';
import type { SoftwareApp, TutorialEpisode, TutorialSeries } from '@app-picks/shared';
import { siteConfig } from '../../../config/sites.js';
import { getApps, getTutorialSeries } from '../../../lib/cms.js';
import { renderTutorialEpisodeMarkdownTwin } from '../../../lib/markdown-twin.js';

export async function getStaticPaths() {
  const allSeries = await getTutorialSeries();
  const paths: Array<{
    params: { series: string; episode: string };
    props: { series: TutorialSeries; episode: TutorialEpisode };
  }> = [];

  for (const series of allSeries) {
    for (const episode of series.episodes) {
      paths.push({
        params: { series: series.slug, episode: episode.slug },
        props: { series, episode },
      });
    }
  }
  return paths;
}

export const GET: APIRoute = async ({ props }) => {
  const { series, episode } = props as {
    series: TutorialSeries;
    episode: TutorialEpisode;
  };
  const apps = await getApps();
  const appsBySlug = new Map(apps.map((a) => [a.slug, a]));
  const relatedApps = series.relatedAppSlugs
    .map((slug) => appsBySlug.get(slug))
    .filter((a): a is SoftwareApp => Boolean(a));

  const md = renderTutorialEpisodeMarkdownTwin(series, episode, relatedApps, siteConfig);

  return new Response(md, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  });
};
