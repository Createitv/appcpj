import {
  ALL_PLATFORMS,
  CategorySchema,
  SoftwareAppSchema,
  TopicCollectionSchema,
  TutorialSeriesSchema,
  getSeedDataset,
  type AppSection,
  type BrowserTarget,
  type Category,
  type PlatformOS,
  type SeedDataset,
  type SoftwareApp,
  type TopicCollection,
  type TutorialSeries,
} from '@app-picks/shared';
import { SITE_TARGET } from '../config/sites.js';

let cachedDataset: Promise<SeedDataset> | null = null;
const seedAppsBySlug = new Map(
  getSeedDataset(SITE_TARGET).apps.map((app) => [app.slug, app]),
);

function inferSectionsFromDoc(
  categorySlug: string,
  tags: string[],
  seedFallback?: SoftwareApp,
): AppSection[] {
  if (seedFallback?.sections && seedFallback.sections.length > 0) {
    return seedFallback.sections;
  }
  const set = new Set<AppSection>();
  const lowerTags = tags.map((t) => t.toLowerCase());
  if (categorySlug === 'ai-tools' || lowerTags.includes('ai产品') || lowerTags.includes('ai-tools')) {
    set.add('ai');
  }
  if (
    categorySlug === 'browser-extensions' ||
    lowerTags.includes('浏览器插件') ||
    lowerTags.includes('browser-extension')
  ) {
    set.add('extension');
  }
  if (set.size === 0) {
    set.add('software');
  }
  return Array.from(set);
}

function inferBrowsersFromDoc(tags: string[], seedFallback?: SoftwareApp): BrowserTarget[] {
  if (seedFallback?.browsers && seedFallback.browsers.length > 0) {
    return seedFallback.browsers;
  }
  const lower = new Set(tags.map((t) => t.toLowerCase()));
  const result: BrowserTarget[] = [];
  if (lower.has('chrome')) result.push('chrome');
  if (lower.has('edge')) result.push('edge');
  if (lower.has('firefox')) result.push('firefox');
  if (lower.has('safari')) result.push('safari');
  return result;
}

async function fetchJsonWithTimeout<T>(url: string, timeoutMs = 3000): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} for ${url}`);
    }
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

interface PayloadListResponse<T> {
  docs?: T[];
}

function normalizePayloadApp(raw: Record<string, unknown>): SoftwareApp | null {
  const categoryField = raw.category;
  const categorySlug =
    typeof categoryField === 'object' && categoryField !== null && 'slug' in categoryField
      ? String((categoryField as Record<string, unknown>).slug)
      : String(raw.categorySlug ?? 'utilities');

  const tagsRaw = Array.isArray(raw.tags) ? raw.tags : [];
  const tags = tagsRaw.map((t) =>
    typeof t === 'object' && t !== null && 'name' in t
      ? String((t as Record<string, unknown>).name)
      : String(t),
  );

  const sameAsRaw = Array.isArray(raw.sameAs) ? raw.sameAs : [];
  const sameAs = sameAsRaw
    .map((entry) =>
      typeof entry === 'object' && entry !== null && 'url' in entry
        ? String((entry as Record<string, unknown>).url)
        : String(entry),
    )
    .filter(Boolean);

  const bestForRaw = Array.isArray(raw.bestFor) ? raw.bestFor : [];
  const bestFor = bestForRaw.map((entry) =>
    typeof entry === 'object' && entry !== null && 'item' in entry
      ? String((entry as Record<string, unknown>).item)
      : String(entry),
  );

  const skipIfRaw = Array.isArray(raw.skipIf) ? raw.skipIf : [];
  const skipIf = skipIfRaw.map((entry) =>
    typeof entry === 'object' && entry !== null && 'item' in entry
      ? String((entry as Record<string, unknown>).item)
      : String(entry),
  );

  const altsRaw = Array.isArray(raw.alternatives)
    ? raw.alternatives
    : Array.isArray(raw.alternativeSlugs)
      ? raw.alternativeSlugs
      : [];
  const alternativeSlugs = altsRaw.map((entry) =>
    typeof entry === 'object' && entry !== null && 'slug' in entry
      ? String((entry as Record<string, unknown>).slug)
      : String(entry),
  );

  const slug = String(raw.slug ?? '');
  const seedFallback = seedAppsBySlug.get(slug);

  const parsed = SoftwareAppSchema.safeParse({
    ...raw,
    id: String(raw.id ?? raw.slug ?? ''),
    categorySlug,
    tags,
    sameAs,
    bestFor,
    skipIf,
    alternativeSlugs,
    iconBadge: String(
      raw.iconBadge ?? seedFallback?.iconBadge ?? String(raw.name ?? 'AP').slice(0, 2).toUpperCase(),
    ),
    sections: Array.isArray(raw.sections)
      ? raw.sections
      : inferSectionsFromDoc(categorySlug, tags, seedFallback),
    browsers: Array.isArray(raw.browsers)
      ? raw.browsers
      : inferBrowsersFromDoc(tags, seedFallback),
    aiCapabilities: Array.isArray(raw.aiCapabilities)
      ? raw.aiCapabilities
      : (seedFallback?.aiCapabilities ?? []),
    wingetId: typeof raw.wingetId === 'string' ? raw.wingetId : seedFallback?.wingetId,
    brewCask: typeof raw.brewCask === 'string' ? raw.brewCask : seedFallback?.brewCask,
  });

  return parsed.success ? parsed.data : null;
}

function normalizePayloadTutorialSeries(raw: Record<string, unknown>): TutorialSeries | null {
  const relatedAppsRaw = Array.isArray(raw.relatedApps)
    ? raw.relatedApps
    : Array.isArray(raw.relatedAppSlugs)
      ? raw.relatedAppSlugs
      : [];
  const relatedAppSlugs = relatedAppsRaw.map((entry) =>
    typeof entry === 'object' && entry !== null && 'slug' in entry
      ? String((entry as Record<string, unknown>).slug)
      : String(entry),
  );

  const episodesRaw = Array.isArray(raw.episodes) ? raw.episodes : [];
  const episodes = episodesRaw.map((ep) => {
    const epObj = (ep ?? {}) as Record<string, unknown>;
    const takeawaysRaw = Array.isArray(epObj.keyTakeaways) ? epObj.keyTakeaways : [];
    const keyTakeaways = takeawaysRaw.map((t) =>
      typeof t === 'object' && t !== null && 'item' in t
        ? String((t as Record<string, unknown>).item)
        : String(t),
    );
    return {
      ...epObj,
      keyTakeaways,
    };
  });

  const parsed = TutorialSeriesSchema.safeParse({
    ...raw,
    id: String(raw.id ?? raw.slug ?? ''),
    relatedAppSlugs,
    episodes,
  });

  return parsed.success ? parsed.data : null;
}

async function loadDatasetFromCmsOrSeed(): Promise<SeedDataset> {
  const seed = getSeedDataset(SITE_TARGET);
  const cmsApiUrl =
    (typeof process !== 'undefined' ? process.env.CMS_API_URL : undefined) ||
    import.meta.env.CMS_API_URL;

  if (!cmsApiUrl) {
    return seed;
  }

  const base = cmsApiUrl.replace(/\/+$/, '');
  const filter = `where[siteTarget][equals]=${encodeURIComponent(SITE_TARGET)}&limit=500&depth=2`;

  try {
    const [appsRes, catsRes, topicsRes, tutorialsRes] = await Promise.all([
      fetchJsonWithTimeout<PayloadListResponse<Record<string, unknown>>>(
        `${base}/api/apps?${filter}`,
      ),
      fetchJsonWithTimeout<PayloadListResponse<Record<string, unknown>>>(
        `${base}/api/categories?${filter}`,
      ),
      fetchJsonWithTimeout<PayloadListResponse<Record<string, unknown>>>(
        `${base}/api/topics?${filter}`,
      ),
      fetchJsonWithTimeout<PayloadListResponse<Record<string, unknown>>>(
        `${base}/api/tutorial-series?${filter}`,
      ).catch(() => ({ docs: [] })),
    ]);

    const apps = (appsRes.docs ?? [])
      .map(normalizePayloadApp)
      .filter((item): item is SoftwareApp => item !== null);
    const categories = (catsRes.docs ?? [])
      .map((doc) => CategorySchema.safeParse(doc))
      .filter((r) => r.success)
      .map((r) => r.data);
    const topics = (topicsRes.docs ?? [])
      .map((doc) => {
        const appSlugs = Array.isArray(doc.apps)
          ? doc.apps.map((a) =>
              typeof a === 'object' && a !== null && 'slug' in a
                ? String((a as Record<string, unknown>).slug)
                : String(a),
            )
          : Array.isArray(doc.appSlugs)
            ? doc.appSlugs.map(String)
            : [];
        return TopicCollectionSchema.safeParse({ ...doc, appSlugs });
      })
      .filter((r) => r.success)
      .map((r) => r.data);
    const tutorialSeries = (tutorialsRes.docs ?? [])
      .map(normalizePayloadTutorialSeries)
      .filter((item): item is TutorialSeries => item !== null);

    if (apps.length === 0) {
      console.warn(
        `[cms] CMS returned 0 apps for SITE_TARGET=${SITE_TARGET}; falling back to @app-picks/shared seed dataset.`,
      );
      return seed;
    }

    return {
      apps,
      categories,
      topics,
      tutorialSeries: tutorialSeries.length > 0 ? tutorialSeries : seed.tutorialSeries,
    };
  } catch (err) {
    console.warn(
      `[cms] Could not reach CMS_API_URL (${base}): ${err instanceof Error ? err.message : String(err)}. Falling back to @app-picks/shared seed dataset.`,
    );
    return seed;
  }
}

export function getDataset(): Promise<SeedDataset> {
  if (!cachedDataset) {
    cachedDataset = loadDatasetFromCmsOrSeed();
  }
  return cachedDataset;
}

export async function getApps(): Promise<SoftwareApp[]> {
  const { apps } = await getDataset();
  return apps;
}

export async function getAppBySlug(slug: string): Promise<SoftwareApp | undefined> {
  const apps = await getApps();
  return apps.find((a) => a.slug === slug);
}

export async function getCategories(): Promise<Category[]> {
  const { categories } = await getDataset();
  return categories;
}

export async function getCategoryBySlug(slug: string): Promise<Category | undefined> {
  const categories = await getCategories();
  return categories.find((c) => c.slug === slug);
}

export async function getTopics(): Promise<TopicCollection[]> {
  const { topics } = await getDataset();
  return topics;
}

export async function getTopicBySlug(slug: string): Promise<TopicCollection | undefined> {
  const topics = await getTopics();
  return topics.find((t) => t.slug === slug);
}

export async function getTutorialSeries(): Promise<TutorialSeries[]> {
  const { tutorialSeries } = await getDataset();
  return tutorialSeries;
}

export async function getTutorialSeriesBySlug(slug: string): Promise<TutorialSeries | undefined> {
  const list = await getTutorialSeries();
  return list.find((s) => s.slug === slug);
}

export async function getTutorialSeriesForApp(appSlug: string): Promise<TutorialSeries[]> {
  const list = await getTutorialSeries();
  return list.filter((s) => s.relatedAppSlugs.includes(appSlug));
}

export function getSeriesTotalDurationSeconds(series: TutorialSeries): number {
  return series.episodes.reduce((acc, ep) => acc + ep.durationSeconds, 0);
}

export function formatTotalDuration(totalSeconds: number, isCn: boolean): string {
  const mins = Math.round(totalSeconds / 60);
  if (mins >= 60) {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return isCn ? `${h} 小时 ${m} 分钟` : `${h}h ${m}m`;
  }
  return isCn ? `${mins} 分钟` : `${mins} min`;
}

export async function getAppsByPlatform(os: PlatformOS): Promise<SoftwareApp[]> {
  const apps = await getApps();
  return apps.filter((a) => a.platforms.includes(os));
}

export function getAppSections(app: SoftwareApp): AppSection[] {
  if (app.sections && app.sections.length > 0) return app.sections;
  if (app.categorySlug === 'ai-tools') return ['ai'];
  if (app.categorySlug === 'browser-extensions') return ['extension'];
  return ['software'];
}

export async function getAiApps(): Promise<SoftwareApp[]> {
  const apps = await getApps();
  return apps.filter(
    (a) => getAppSections(a).includes('ai') || a.categorySlug === 'ai-tools',
  );
}

export async function getExtensionApps(): Promise<SoftwareApp[]> {
  const apps = await getApps();
  return apps.filter(
    (a) => getAppSections(a).includes('extension') || a.categorySlug === 'browser-extensions',
  );
}

export async function getAppsByOsAndCategory(
  os: PlatformOS,
  categorySlug: string,
): Promise<SoftwareApp[]> {
  const apps = await getApps();
  return apps.filter((a) => a.platforms.includes(os) && a.categorySlug === categorySlug);
}

export async function getAllOsCategoryPairs(includeEmpty = false): Promise<
  Array<{ os: PlatformOS; category: Category; apps: SoftwareApp[] }>
> {
  const [apps, categories] = await Promise.all([getApps(), getCategories()]);
  const pairs: Array<{ os: PlatformOS; category: Category; apps: SoftwareApp[] }> = [];

  for (const os of ALL_PLATFORMS) {
    for (const category of categories) {
      const matched = apps.filter(
        (a) => a.platforms.includes(os) && a.categorySlug === category.slug,
      );
      if (includeEmpty || matched.length > 0) pairs.push({ os, category, apps: matched });
    }
  }
  return pairs;
}

export async function getAlternativesForApp(app: SoftwareApp): Promise<SoftwareApp[]> {
  const apps = await getApps();
  const bySlug = new Map(apps.map((item) => [item.slug, item]));
  const result: SoftwareApp[] = [];
  const seen = new Set<string>([app.slug]);

  for (const altSlug of app.alternativeSlugs) {
    if (seen.has(altSlug)) continue;
    const found = bySlug.get(altSlug);
    if (found) {
      seen.add(altSlug);
      result.push(found);
    }
  }

  for (const candidate of apps) {
    if (seen.has(candidate.slug)) continue;
    if (candidate.categorySlug === app.categorySlug) {
      seen.add(candidate.slug);
      result.push(candidate);
    }
  }

  return result;
}
