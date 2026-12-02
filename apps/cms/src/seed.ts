import type { Payload } from 'payload';
import { getSeedDataset } from '@app-picks/shared';

function slugifyTag(name: string): string {
  const ascii = name
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fff]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return ascii || 'tag';
}

/**
 * Automatic idempotent incremental seeder for PostgreSQL.
 * Checks existing slugs across categories, tags, apps, topics, and tutorial series,
 * and inserts ONLY newly added entries that do not yet exist in PostgreSQL.
 * Every item create is isolated in try/catch so startup never crashes.
 */
export async function seedInitialData(payload: Payload): Promise<void> {
  if (process.env.PAYLOAD_AUTO_SEED === 'false') {
    return;
  }

  const dataset = getSeedDataset('cn');
  const seedContext = { skipRebuildWebhook: true };

  // Pre-flight probe to make sure DB tables exist before running incremental checks
  try {
    await payload.count({ collection: 'apps' });
  } catch (err) {
    payload.logger.warn(
      `[auto-seed] Could not query apps collection yet (${err instanceof Error ? err.message : String(err)}); skipping incremental seed.`,
    );
    return;
  }

  let createdCategories = 0;
  let createdTags = 0;
  let createdApps = 0;
  let createdTopics = 0;
  let createdTutorials = 0;

  // 1. Incremental Categories
  const categoryIdBySlug = new Map<string, number | string>();
  try {
    const existingCats = await payload.find({
      collection: 'categories',
      limit: 500,
      depth: 0,
    });
    for (const doc of existingCats.docs as Array<{ id: number | string; slug?: unknown }>) {
      if (typeof doc.slug === 'string') {
        categoryIdBySlug.set(doc.slug, doc.id);
      }
    }
  } catch (err) {
    payload.logger.warn(
      `[auto-seed] Failed to list existing categories: ${err instanceof Error ? err.message : String(err)}`,
    );
  }

  for (const cat of dataset.categories) {
    if (categoryIdBySlug.has(cat.slug)) continue;
    try {
      const created = await payload.create({
        collection: 'categories',
        context: seedContext,
        data: {
          siteTarget: 'cn',
          slug: cat.slug,
          name: cat.name,
          description: cat.description,
          seoDescription: cat.seoDescription,
        },
      });
      categoryIdBySlug.set(cat.slug, created.id);
      createdCategories++;
    } catch (err) {
      payload.logger.warn(
        `[auto-seed] Failed to seed category "${cat.slug}": ${err instanceof Error ? err.message : String(err)}`,
      );
    }
  }

  // 2. Incremental Tags
  const tagIdByName = new Map<string, number | string>();
  try {
    const existingTags = await payload.find({
      collection: 'tags',
      limit: 1000,
      depth: 0,
    });
    for (const doc of existingTags.docs as Array<{ id: number | string; name?: unknown }>) {
      if (typeof doc.name === 'string') {
        tagIdByName.set(doc.name, doc.id);
      }
    }
  } catch (err) {
    payload.logger.warn(
      `[auto-seed] Failed to list existing tags: ${err instanceof Error ? err.message : String(err)}`,
    );
  }

  const uniqueTags = Array.from(new Set(dataset.apps.flatMap((a) => a.tags)));
  for (const tagName of uniqueTags) {
    if (tagIdByName.has(tagName)) continue;
    const slug = slugifyTag(tagName);
    try {
      const created = await payload.create({
        collection: 'tags',
        context: seedContext,
        data: {
          siteTarget: 'cn',
          slug,
          name: tagName,
        },
      });
      tagIdByName.set(tagName, created.id);
      createdTags++;
    } catch (err) {
      payload.logger.warn(
        `[auto-seed] Failed to seed tag "${tagName}": ${err instanceof Error ? err.message : String(err)}`,
      );
    }
  }

  // 3. Incremental Apps (Pass 1 — insert missing slugs)
  const appIdBySlug = new Map<string, number | string>();
  const newlyCreatedAppSlugs = new Set<string>();
  try {
    const existingApps = await payload.find({
      collection: 'apps',
      limit: 1000,
      depth: 0,
    });
    for (const doc of existingApps.docs as Array<{ id: number | string; slug?: unknown }>) {
      if (typeof doc.slug === 'string') {
        appIdBySlug.set(doc.slug, doc.id);
      }
    }
  } catch (err) {
    payload.logger.warn(
      `[auto-seed] Failed to list existing apps: ${err instanceof Error ? err.message : String(err)}`,
    );
  }

  const fallbackCategoryId = Array.from(categoryIdBySlug.values())[0];

  for (const app of dataset.apps) {
    if (appIdBySlug.has(app.slug)) continue;
    const categoryId = categoryIdBySlug.get(app.categorySlug) ?? fallbackCategoryId;
    if (!categoryId) continue;

    const tagIds = app.tags
      .map((t) => tagIdByName.get(t))
      .filter((id): id is number | string => id !== undefined);

    try {
      const created = await payload.create({
        collection: 'apps',
        context: seedContext,
        data: {
          siteTarget: 'cn',
          slug: app.slug,
          name: app.name,
          subtitle: app.subtitle,
          tldr: app.tldr,
          summary: app.summary,
          bodyMarkdown: app.bodyMarkdown,
          platforms: app.platforms,
          category: categoryId,
          tags: tagIds,
          version: app.version,
          sizeDisplay: app.sizeDisplay,
          osRequirements: app.osRequirements,
          license: app.license,
          pricing: app.pricing,
          pricingLabel: app.pricingLabel,
          adFree: app.adFree,
          adFreeNote: app.adFreeNote,
          networkRequirement: app.networkRequirement,
          openSource: app.openSource,
          officialUrl: app.officialUrl,
          githubUrl: app.githubUrl,
          sameAs: app.sameAs.map((url) => ({ url })),
          testedEnv: app.testedEnv,
          verifiedDate: app.verifiedDate,
          rating: app.rating,
          reviewAuthor: app.reviewAuthor,
          bestFor: app.bestFor.map((item) => ({ item })),
          skipIf: app.skipIf.map((item) => ({ item })),
          downloadChannels: app.downloadChannels,
          video: app.video
            ? {
                title: app.video.title,
                description: app.video.description,
                provider: app.video.provider,
                videoId: app.video.videoId,
                embedUrl: app.video.embedUrl,
                watchUrl: app.video.watchUrl,
                durationIso: app.video.durationIso,
                durationDisplay: app.video.durationDisplay,
                uploadDate: app.video.uploadDate,
                thumbnailUrl: app.video.thumbnailUrl,
                posterAlt: app.video.posterAlt,
                chapters: app.video.chapters,
              }
            : undefined,
          faqs: app.faqs,
          changelog: app.changelog.map((rel) => ({
            version: rel.version,
            date: rel.date,
            highlights: rel.highlights.map((text) => ({ text })),
          })),
          featured: app.featured,
        },
      });
      appIdBySlug.set(app.slug, created.id);
      newlyCreatedAppSlugs.add(app.slug);
      createdApps++;
    } catch (err) {
      payload.logger.warn(
        `[auto-seed] Failed to seed app "${app.slug}": ${err instanceof Error ? err.message : String(err)}`,
      );
    }
  }

  // 4. Link alternative app relationships for newly inserted apps
  for (const app of dataset.apps) {
    if (!newlyCreatedAppSlugs.has(app.slug)) continue;
    const id = appIdBySlug.get(app.slug);
    if (!id || app.alternativeSlugs.length === 0) continue;
    const altIds = app.alternativeSlugs
      .map((s) => appIdBySlug.get(s))
      .filter((altId): altId is number | string => altId !== undefined && altId !== id);
    if (altIds.length === 0) continue;

    try {
      await payload.update({
        collection: 'apps',
        id,
        context: seedContext,
        data: { alternatives: altIds },
      });
    } catch (err) {
      payload.logger.warn(
        `[auto-seed] Failed to link alternatives for "${app.slug}": ${err instanceof Error ? err.message : String(err)}`,
      );
    }
  }

  // 5. Incremental Topics / Collections
  const existingTopicSlugs = new Set<string>();
  try {
    const existingTopics = await payload.find({
      collection: 'topics',
      limit: 500,
      depth: 0,
    });
    for (const doc of existingTopics.docs as Array<{ slug?: unknown }>) {
      if (typeof doc.slug === 'string') {
        existingTopicSlugs.add(doc.slug);
      }
    }
  } catch (err) {
    payload.logger.warn(
      `[auto-seed] Failed to list existing topics: ${err instanceof Error ? err.message : String(err)}`,
    );
  }

  for (const topic of dataset.topics) {
    if (existingTopicSlugs.has(topic.slug)) continue;
    const topicAppIds = topic.appSlugs
      .map((s) => appIdBySlug.get(s))
      .filter((id): id is number | string => id !== undefined);
    if (topicAppIds.length === 0) continue;

    try {
      await payload.create({
        collection: 'topics',
        context: seedContext,
        data: {
          siteTarget: 'cn',
          slug: topic.slug,
          title: topic.title,
          tldr: topic.tldr,
          description: topic.description,
          badge: topic.badge,
          apps: topicAppIds,
          editorNote: topic.editorNote,
        },
      });
      createdTopics++;
    } catch (err) {
      payload.logger.warn(
        `[auto-seed] Failed to seed topic "${topic.slug}": ${err instanceof Error ? err.message : String(err)}`,
      );
    }
  }

  // 6. Incremental Tutorial Series
  const existingSeriesSlugs = new Set<string>();
  try {
    const existingSeries = await payload.find({
      collection: 'tutorial-series',
      limit: 200,
      depth: 0,
    });
    for (const doc of existingSeries.docs as Array<{ slug?: unknown }>) {
      if (typeof doc.slug === 'string') {
        existingSeriesSlugs.add(doc.slug);
      }
    }
  } catch (err) {
    payload.logger.warn(
      `[auto-seed] Failed to list existing tutorial series: ${err instanceof Error ? err.message : String(err)}`,
    );
  }

  for (const series of dataset.tutorialSeries) {
    if (existingSeriesSlugs.has(series.slug)) continue;
    const relatedAppIds = series.relatedAppSlugs
      .map((s) => appIdBySlug.get(s))
      .filter((id): id is number | string => id !== undefined);

    try {
      await payload.create({
        collection: 'tutorial-series',
        context: seedContext,
        data: {
          siteTarget: 'cn',
          slug: series.slug,
          title: series.title,
          subtitle: series.subtitle,
          summary: series.summary,
          coverTheme: series.coverTheme,
          accentColor: series.accentColor,
          difficulty: series.difficulty,
          status: series.status,
          instructor: series.instructor,
          relatedApps: relatedAppIds,
          episodes: series.episodes.map((ep) => ({
            episodeNumber: ep.episodeNumber,
            slug: ep.slug,
            title: ep.title,
            duration: ep.duration,
            durationSeconds: ep.durationSeconds,
            summary: ep.summary,
            videoProvider: ep.videoProvider,
            videoId: ep.videoId,
            embedUrl: ep.embedUrl,
            watchUrl: ep.watchUrl,
            keyTakeaways: ep.keyTakeaways.map((item) => ({ item })),
            notesMarkdown: ep.notesMarkdown,
            timestamps: ep.timestamps,
            freePreview: ep.freePreview,
          })),
        },
      });
      createdTutorials++;
    } catch (err) {
      payload.logger.warn(
        `[auto-seed] Failed to seed tutorial series "${series.slug}": ${err instanceof Error ? err.message : String(err)}`,
      );
    }
  }

  payload.logger.info(
    `[auto-seed] Incremental sync finished: +${createdCategories} categories, +${createdTags} tags, +${createdApps} apps, +${createdTopics} topics, +${createdTutorials} tutorial series (total apps tracked: ${appIdBySlug.size}).`,
  );
}
