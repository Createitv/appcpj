import type {
  Category,
  SeedDataset,
  SiteTarget,
  SoftwareApp,
  TopicCollection,
  TutorialSeries,
} from './schemas.js';
import { CN_APPS, CN_CATEGORIES, CN_TOPICS } from './seed-cn.js';
import { GLOBAL_APPS, GLOBAL_CATEGORIES, GLOBAL_TOPICS } from './seed-global.js';
import { CN_TUTORIAL_SERIES, GLOBAL_TUTORIAL_SERIES } from './seed-tutorials.js';

export function getSeedDataset(target: SiteTarget): SeedDataset {
  if (target === 'global') {
    return {
      apps: GLOBAL_APPS,
      categories: GLOBAL_CATEGORIES,
      topics: GLOBAL_TOPICS,
      tutorialSeries: GLOBAL_TUTORIAL_SERIES,
    };
  }
  return {
    apps: CN_APPS,
    categories: CN_CATEGORIES,
    topics: CN_TOPICS,
    tutorialSeries: CN_TUTORIAL_SERIES,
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

export function getSeedTutorialSeries(target: SiteTarget): TutorialSeries[] {
  return getSeedDataset(target).tutorialSeries;
}
