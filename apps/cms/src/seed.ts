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
 * Automatic idempotent first-boot seeder for fresh PostgreSQL databases.
 * Seeds CN categories, tags, all 34 CN software reviews, topics, and all 4 tutorial series (22 episodes).
 * Every item create is isolated in try/catch so startup never crashes.
 */
export async function seedInitialData(payload: Payload): Promise<void> {
  if (process.env.PAYLOAD_AUTO_SEED === 'false') {
    return;
  }

  try {
    const existing = await payload.count({ collection: 'apps' });
    if (existing.totalDocs > 0) {
      payload.logger.info(
        `[auto-seed] Skipping initial seed: ${existing.totalDocs} apps already present.`,
      );
      return;
    }
  } catch (err) {
    payload.logger.warn(
      `[auto-seed] Could not query apps count yet (${err instanceof Error ? err.message : String(err)}); skipping seed.`,
    );
    return;
  }

  const dataset = getSeedDataset('cn');
  const seedContext = { skipRebuildWebhook: true };
  payload.logger.info(
    `[auto-seed] Fresh database detected. Seeding ${dataset.categories.length} categories, ${dataset.apps.length} apps, ${dataset.topics.length} topics, and ${dataset.tutorialSeries.length} tutorial series...`,
  );

  // 1. Seed Categories
  const categoryIdBySlug = new Map<string, number | string>();
  for (const cat of dataset.categories) {
    try {
      const existingCat = await payload.find({
        collection: 'categories',
        where: { slug: { equals: cat.slug } },
        limit: 1,
      });
      if (existingCat.docs[0]) {
        categoryIdBySlug.set(cat.slug, existingCat.docs[0].id);
        continue;
      }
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
    } catch (err) {
      payload.logger.warn(
        `[auto-seed] Failed to seed category "${cat.slug}": ${err instanceof Error ? err.message : String(err)}`,
      );
    }
  }

  // 2. Seed Unique Tags
  const tagIdByName = new Map<string, number | string>();
  const uniqueTags = Array.from(new Set(dataset.apps.flatMap((a) => a.tags)));
  for (const tagName of uniqueTags) {
    const slug = slugifyTag(tagName);
    try {
      const existingTag = await payload.find({
        collection: 'tags',
        where: { name: { equals: tagName } },
        limit: 1,
      });
      if (existingTag.docs[0]) {
        tagIdByName.set(tagName, existingTag.docs[0].id);
        continue;
      }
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
    } catch (err) {
      payload.logger.warn(
        `[auto-seed] Failed to seed tag "${tagName}": ${err instanceof Error ? err.message : String(err)}`,
      );
    }
  }

  // 3. Seed Apps (Pass 1 — core fields without self-referential alternatives)
  const appIdBySlug = new Map<string, number | string>();
  const fallbackCategoryId = Array.from(categoryIdBySlug.values())[0];

  for (const app of dataset.apps) {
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
    } catch (err) {
      payload.logger.warn(
        `[auto-seed] Failed to seed app "${app.slug}": ${err instanceof Error ? err.message : String(err)}`,
      );
    }
  }

  // 4. Seed Apps (Pass 2 — link alternative app relationships)
  for (const app of dataset.apps) {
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

  // 5. Seed Topics
  for (const topic of dataset.topics) {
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
    } catch (err) {
      payload.logger.warn(
        `[auto-seed] Failed to seed topic "${topic.slug}": ${err instanceof Error ? err.message : String(err)}`,
      );
    }
  }

  // 6. Seed Tutorial Series (all 4 series / 22 episodes)
  for (const series of dataset.tutorialSeries) {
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
    } catch (err) {
      payload.logger.warn(
        `[auto-seed] Failed to seed tutorial series "${series.slug}": ${err instanceof Error ? err.message : String(err)}`,
      );
    }
  }

  payload.logger.info(
    `[auto-seed] Initial seed completed: ${categoryIdBySlug.size} categories, ${appIdBySlug.size} apps, ${dataset.topics.length} topics, ${dataset.tutorialSeries.length} tutorial series.`,
  );
}
