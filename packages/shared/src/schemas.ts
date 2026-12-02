import { z } from 'zod';

export const SiteTargetSchema = z.enum(['cn', 'global']);
export type SiteTarget = z.infer<typeof SiteTargetSchema>;

export const PlatformOSSchema = z.enum(['ios', 'windows', 'macos', 'android', 'linux']);
export type PlatformOS = z.infer<typeof PlatformOSSchema>;

export const ALL_PLATFORMS: readonly PlatformOS[] = [
  'ios',
  'windows',
  'macos',
  'android',
  'linux',
] as const;

export const AppSectionSchema = z.enum(['software', 'ai', 'extension']);
export type AppSection = z.infer<typeof AppSectionSchema>;

export const BrowserTargetSchema = z.enum(['chrome', 'edge', 'firefox', 'safari']);
export type BrowserTarget = z.infer<typeof BrowserTargetSchema>;

export const ALL_BROWSERS: readonly BrowserTarget[] = [
  'chrome',
  'edge',
  'firefox',
  'safari',
] as const;

export const PricingModelSchema = z.enum([
  'open-source',
  'free',
  'freemium',
  'paid',
]);
export type PricingModel = z.infer<typeof PricingModelSchema>;

export const DownloadChannelTypeSchema = z.enum([
  'official',
  'github',
  'quark',
  'lanzou',
  'winget',
  'homebrew',
  'appstore',
  'playstore',
  'fdroid',
  'other',
]);
export type DownloadChannelType = z.infer<typeof DownloadChannelTypeSchema>;

export const DownloadChannelSchema = z.object({
  label: z.string().min(1),
  url: z.string().url(),
  channelType: DownloadChannelTypeSchema,
  platform: PlatformOSSchema.optional(),
  note: z.string().optional(),
  extractCode: z.string().optional(),
  installCommand: z.string().optional(),
});
export type DownloadChannel = z.infer<typeof DownloadChannelSchema>;

export const VideoChapterSchema = z.object({
  name: z.string().min(1),
  startOffset: z.number().int().nonnegative(),
  endOffset: z.number().int().positive().optional(),
  summary: z.string().min(1),
});
export type VideoChapter = z.infer<typeof VideoChapterSchema>;

export const VideoTutorialSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  provider: z.enum(['bilibili', 'youtube', 'self-hosted']),
  videoId: z.string().min(1),
  embedUrl: z.string().url(),
  watchUrl: z.string().url(),
  durationIso: z.string().min(2),
  durationDisplay: z.string().min(2),
  uploadDate: z.string().min(8),
  thumbnailUrl: z.string().min(1),
  posterAlt: z.string().min(1),
  chapters: z.array(VideoChapterSchema).default([]),
});
export type VideoTutorial = z.infer<typeof VideoTutorialSchema>;

export const FaqItemSchema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
});
export type FaqItem = z.infer<typeof FaqItemSchema>;

export const VersionEntrySchema = z.object({
  version: z.string().min(1),
  date: z.string().min(8),
  highlights: z.array(z.string().min(1)).min(1),
});
export type VersionEntry = z.infer<typeof VersionEntrySchema>;

export const SoftwareAppSchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  siteTarget: SiteTargetSchema,
  name: z.string().min(1),
  subtitle: z.string().min(1),
  /** Answer-First 60-90 char TL;DR definition lead displayed directly under H1 */
  tldr: z.string().min(20).max(180),
  summary: z.string().min(20),
  bodyMarkdown: z.string().min(20),
  platforms: z.array(PlatformOSSchema).min(1),
  categorySlug: z.string().min(1),
  tags: z.array(z.string()).default([]),
  version: z.string().min(1),
  sizeDisplay: z.string().min(1),
  osRequirements: z.string().min(1),
  license: z.string().min(1),
  pricing: PricingModelSchema,
  pricingLabel: z.string().min(1),
  adFree: z.boolean(),
  adFreeNote: z.string().min(1),
  networkRequirement: z.string().min(1),
  openSource: z.boolean(),
  officialUrl: z.string().url(),
  githubUrl: z.string().url().optional(),
  sameAs: z.array(z.string().url()).default([]),
  testedEnv: z.string().min(1),
  verifiedDate: z.string().min(8),
  publishedAt: z.string().min(8),
  updatedAt: z.string().min(8),
  rating: z.number().min(1).max(5),
  reviewAuthor: z.string().min(1),
  bestFor: z.array(z.string().min(1)).min(1),
  skipIf: z.array(z.string().min(1)).min(1),
  downloadChannels: z.array(DownloadChannelSchema).min(1),
  video: VideoTutorialSchema.optional(),
  faqs: z.array(FaqItemSchema).min(1),
  changelog: z.array(VersionEntrySchema).default([]),
  alternativeSlugs: z.array(z.string()).default([]),
  featured: z.boolean().default(false),
  readMinutes: z.number().int().positive().default(4),
  recommendCount: z.number().int().nonnegative().default(128),
  accentColor: z.string().default('#242424'),
  iconBadge: z.string().min(1).max(4),
  sections: z.array(AppSectionSchema).optional(),
  browsers: z.array(BrowserTargetSchema).optional(),
  aiCapabilities: z.array(z.string()).optional(),
  wingetId: z.string().optional(),
  brewCask: z.string().optional(),
});
export type SoftwareApp = z.infer<typeof SoftwareAppSchema>;

export interface CommercialAlternativeRow {
  name: string;
  slug?: string;
  pricing: string;
  openSource: boolean;
  adFree: boolean;
  platforms: string;
  highlight: string;
}

export interface CommercialAlternativeGuide {
  slug: string;
  siteTarget: SiteTarget;
  targetName: string;
  title: string;
  subtitle: string;
  tldr: string;
  painPoints: string[];
  recommendedAppSlugs: string[];
  comparisonRows: CommercialAlternativeRow[];
  faqs: FaqItem[];
  keywords: string[];
  updatedAt: string;
}

export interface VsDimensionRow {
  dimension: string;
  appA: string;
  appB: string;
  winner?: 'a' | 'b' | 'tie';
}

export interface VsComparison {
  pair: string;
  siteTarget: SiteTarget;
  title: string;
  subtitle: string;
  tldr: string;
  appAName: string;
  appASlug?: string;
  appBName: string;
  appBSlug?: string;
  dimensions: VsDimensionRow[];
  chooseAIf: string[];
  chooseBIf: string[];
  verdict: string;
  faqs: FaqItem[];
  keywords: string[];
  updatedAt: string;
}

export interface InstallPackEntry {
  id: string;
  name: string;
  appSlug?: string;
  category: 'essentials' | 'ai' | 'media' | 'productivity' | 'security' | 'dev';
  taglineCn: string;
  taglineEn: string;
  wingetId?: string;
  brewCask?: string;
  openSource: boolean;
  defaultChecked?: boolean;
}

export const CategorySchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  siteTarget: SiteTargetSchema,
  name: z.string().min(1),
  description: z.string().min(1),
  seoDescription: z.string().min(1),
});
export type Category = z.infer<typeof CategorySchema>;

export const TopicCollectionSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  siteTarget: SiteTargetSchema,
  title: z.string().min(1),
  tldr: z.string().min(20),
  description: z.string().min(20),
  badge: z.string().min(1),
  updatedAt: z.string().min(8),
  appSlugs: z.array(z.string()).min(1),
  editorNote: z.string().min(1),
});
export type TopicCollection = z.infer<typeof TopicCollectionSchema>;

export const NavLinkSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
  badge: z.string().optional(),
});
export type NavLink = z.infer<typeof NavLinkSchema>;

export const SiteTargetConfigSchema = z.object({
  target: SiteTargetSchema,
  siteName: z.string().min(1),
  siteTagline: z.string().min(1),
  siteUrl: z.string().url(),
  locale: z.string().min(2),
  lang: z.string().min(2),
  theme: z.enum(['cn', 'global']),
  description: z.string().min(1),
  organizationName: z.string().min(1),
  organizationUrl: z.string().url(),
  authorName: z.string().min(1),
  pagefindLang: z.enum(['zh', 'en']),
  robotsAllowedBots: z.array(z.string().min(1)).min(1),
  navLinks: z.array(NavLinkSchema).min(1),
});
export type SiteTargetConfig = z.infer<typeof SiteTargetConfigSchema>;

export const TutorialTimestampSchema = z.object({
  time: z.string().min(4),
  seconds: z.number().int().nonnegative(),
  label: z.string().min(1),
});
export type TutorialTimestamp = z.infer<typeof TutorialTimestampSchema>;

export const TutorialEpisodeSchema = z.object({
  episodeNumber: z.number().int().positive(),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  duration: z.string().min(4),
  durationSeconds: z.number().int().positive(),
  summary: z.string().min(10),
  videoProvider: z.enum(['bilibili', 'youtube', 'direct-hls']),
  videoId: z.string().min(1),
  embedUrl: z.string().url(),
  watchUrl: z.string().url().optional(),
  keyTakeaways: z.array(z.string().min(1)).min(1),
  notesMarkdown: z.string().min(20),
  timestamps: z.array(TutorialTimestampSchema).default([]),
  freePreview: z.boolean().default(true),
});
export type TutorialEpisode = z.infer<typeof TutorialEpisodeSchema>;

export const TutorialSeriesSchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  siteTarget: SiteTargetSchema,
  title: z.string().min(1),
  subtitle: z.string().min(1),
  summary: z.string().min(20),
  coverTheme: z.string().min(1),
  accentColor: z.string().min(4),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
  status: z.enum(['ongoing', 'completed']),
  relatedAppSlugs: z.array(z.string().min(1)).min(1),
  instructor: z.string().min(1),
  updatedAt: z.string().min(8),
  episodes: z.array(TutorialEpisodeSchema).min(1),
});
export type TutorialSeries = z.infer<typeof TutorialSeriesSchema>;

export const ProductSubmissionSchema = z.object({
  appName: z.string().min(1),
  tagline: z.string().min(2),
  officialUrl: z.string().url(),
  submitterRole: z.enum(['user_recommend', 'official_developer']),
  platforms: z.array(PlatformOSSchema).min(1),
  categorySlug: z.string().min(1),
  pricingModel: PricingModelSchema,
  highlights: z.string().min(10),
  screenshotUrls: z.array(z.string().url()).default([]),
  videoUrl: z.string().url().optional(),
  submitterWechatOpenId: z.string().min(1),
  submitterNickname: z.string().min(1),
  status: z.enum(['pending_review', 'approved', 'rejected']).default('pending_review'),
});
export type ProductSubmission = z.infer<typeof ProductSubmissionSchema>;

export interface SeedDataset {
  apps: SoftwareApp[];
  categories: Category[];
  topics: TopicCollection[];
  tutorialSeries: TutorialSeries[];
}
