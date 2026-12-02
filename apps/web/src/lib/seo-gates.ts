/**
 * Layer 4 — Anti-Thin-Content Gate
 * Prevents sparse programmatic hubs from diluting crawl budget or triggering
 * search engine thin-content penalties.
 */
export const MIN_OS_CATEGORY_APPS = 3;
export const MIN_ALTERNATIVES_COUNT = 2;

export function isOsCategoryIndexable(appCount: number): boolean {
  return appCount >= MIN_OS_CATEGORY_APPS;
}

export function isAlternativesIndexable(alternativesCount: number): boolean {
  return alternativesCount >= MIN_ALTERNATIVES_COUNT;
}

export function getRobotsContent(indexable: boolean): string {
  return indexable
    ? 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
    : 'noindex, follow';
}
