import type {
  Category,
  SeedDataset,
  SiteTarget,
  SoftwareApp,
  TopicCollection,
} from './schemas.js';
import { CN_APPS, CN_CATEGORIES, CN_TOPICS } from './seed-cn.js';
import { GLOBAL_APPS, GLOBAL_CATEGORIES, GLOBAL_TOPICS } from './seed-global.js';

export function getSeedDataset(target: SiteTarget): SeedDataset {
  if (target === 'global') {
    return {
      apps: GLOBAL_APPS,
      categories: GLOBAL_CATEGORIES,
      topics: GLOBAL_TOPICS,
    };
  }
  return {
    apps: CN_APPS,
    categories: CN_CATEGORIES,
    topics: CN_TOPICS,
  };
}

export function getSeedApps(target: SiteTarget): SoftwareApp[] {
  return getSeedDataset(target).apps;
}

export function getSeedCategories(target: SiteTarget): Category[] {
  return getSeedDataset(target).categories;
}

export function getSeedTopics(target: SiteTarget): TopicCollection[] {
  return getSeedDataset(target).topics;
}
