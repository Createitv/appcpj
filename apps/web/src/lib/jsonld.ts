import type {
  Category,
  FaqItem,
  SiteTargetConfig,
  SoftwareApp,
  TutorialEpisode,
  TutorialSeries,
} from '@app-picks/shared';
import { formatOsLabel } from '../config/sites.js';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

type JsonLdNode = Record<string, unknown>;

export function secondsToIsoDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `PT${mins}M${secs}S`;
}

export function buildCoreNodes(config: SiteTargetConfig): JsonLdNode[] {
  const orgId = `${config.siteUrl}/#organization`;
  const websiteId = `${config.siteUrl}/#website`;
  const navId = `${config.siteUrl}/#site-navigation`;
  const isCn = config.target === 'cn';

  const navItems = isCn
    ? [
        { name: 'AI 产品', url: `${config.siteUrl}/ai/` },
        { name: '浏览器插件', url: `${config.siteUrl}/extensions/` },
        { name: 'Windows 专区', url: `${config.siteUrl}/windows/` },
        { name: 'macOS 专区', url: `${config.siteUrl}/macos/` },
        { name: 'iOS 专区', url: `${config.siteUrl}/ios/` },
        { name: 'Android 专区', url: `${config.siteUrl}/android/` },
        { name: 'Linux 专区', url: `${config.siteUrl}/linux/` },
        { name: '开源免费', url: `${config.siteUrl}/open-source/` },
        { name: '视频教程', url: `${config.siteUrl}/tutorials/` },
        { name: '一键装机', url: `${config.siteUrl}/install-pack/` },
        { name: '软件平替', url: `${config.siteUrl}/alternatives/` },
        { name: '软件PK', url: `${config.siteUrl}/vs/` },
      ]
    : [
        { name: 'AI Tools', url: `${config.siteUrl}/ai/` },
        { name: 'Browser Extensions', url: `${config.siteUrl}/extensions/` },
        { name: 'Windows', url: `${config.siteUrl}/windows/` },
        { name: 'macOS', url: `${config.siteUrl}/macos/` },
        { name: 'iOS', url: `${config.siteUrl}/ios/` },
        { name: 'Android', url: `${config.siteUrl}/android/` },
        { name: 'Linux', url: `${config.siteUrl}/linux/` },
        { name: 'Open Source', url: `${config.siteUrl}/open-source/` },
        { name: 'Video Courses', url: `${config.siteUrl}/tutorials/` },
        { name: 'Install Pack', url: `${config.siteUrl}/install-pack/` },
        { name: 'Alternatives', url: `${config.siteUrl}/alternatives/` },
        { name: 'Compare', url: `${config.siteUrl}/vs/` },
      ];

  return [
    {
      '@type': 'Organization',
      '@id': orgId,
      name: config.organizationName,
      url: config.organizationUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${config.siteUrl}/icon-512.png`,
        width: 512,
        height: 512,
      },
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: config.siteUrl,
      name: config.siteName,
      alternateName: isCn
        ? ['App Picks', 'appcpj', '软件测评君编辑部']
        : ['App Picks Editorial', 'app-picks.dev'],
      description: config.description,
      inLanguage: config.lang,
      publisher: { '@id': orgId },
      potentialAction: {
        '@type': 'SearchAction',
        target: `${config.siteUrl}/?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'SiteNavigationElement',
      '@id': navId,
      name: isCn ? '全站分区导航' : 'Primary Site Navigation',
      hasPart: navItems.map((item) => ({
        '@type': 'WebPage',
        name: item.name,
        url: item.url,
      })),
    },
  ];
}

export function buildBreadcrumbNode(
  items: BreadcrumbItem[],
  pageUrl: string,
): JsonLdNode {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildAppDetailGraph(
  app: SoftwareApp,
  category: Category | undefined,
  breadcrumbs: BreadcrumbItem[],
  config: SiteTargetConfig,
): Record<string, unknown> {
  const pageUrl = `${config.siteUrl}/app/${app.slug}/`;
  const softwareId = `${pageUrl}#software`;
  const reviewId = `${pageUrl}#review`;
  const videoId = `${pageUrl}#video`;
  const faqId = `${pageUrl}#faq`;
  const orgId = `${config.siteUrl}/#organization`;

  const sameAs = Array.from(
    new Set([app.officialUrl, ...(app.githubUrl ? [app.githubUrl] : []), ...app.sameAs]),
  );

  const isFree =
    app.pricing === 'open-source' || app.pricing === 'free' || app.pricing === 'freemium';

  const softwareNode: JsonLdNode = {
    '@type': 'SoftwareApplication',
    '@id': softwareId,
    name: app.name,
    url: pageUrl,
    description: app.tldr,
    applicationCategory: category?.name ?? app.categorySlug,
    operatingSystem: app.platforms.map((p) => formatOsLabel(p)).join(', '),
    softwareVersion: app.version,
    fileSize: app.sizeDisplay,
    license: app.license,
    isAccessibleForFree: isFree,
    sameAs,
    downloadUrl: app.downloadChannels[0]?.url ?? app.officialUrl,
    offers: {
      '@type': 'Offer',
      price: isFree ? '0' : undefined,
      priceCurrency: config.target === 'cn' ? 'CNY' : 'USD',
      availability: 'https://schema.org/InStock',
      description: app.pricingLabel,
    },
    review: { '@id': reviewId },
  };

  const reviewNode: JsonLdNode = {
    '@type': 'Review',
    '@id': reviewId,
    name:
      config.target === 'cn'
        ? `${app.name} 实测评测与下载指南`
        : `${app.name} Hands-On Editorial Review`,
    itemReviewed: { '@id': softwareId },
    author: {
      '@type': 'Person',
      name: app.reviewAuthor,
      worksFor: { '@id': orgId },
    },
    publisher: { '@id': orgId },
    datePublished: app.publishedAt,
    dateModified: app.updatedAt,
    reviewRating: {
      '@type': 'Rating',
      ratingValue: app.rating,
      bestRating: 5,
      worstRating: 1,
    },
    reviewBody: `${app.tldr} ${app.summary} [Verified Environment: ${app.testedEnv}; Verified Date: ${app.verifiedDate}]`,
    positiveNotes: {
      '@type': 'ItemList',
      itemListElement: app.bestFor.map((note, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: note,
      })),
    },
    negativeNotes: {
      '@type': 'ItemList',
      itemListElement: app.skipIf.map((note, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: note,
      })),
    },
  };

  const techArticleNode: JsonLdNode = {
    '@type': 'TechArticle',
    '@id': `${pageUrl}#article`,
    headline:
      config.target === 'cn'
        ? `${app.name}：${app.subtitle}`
        : `${app.name} — ${app.subtitle}`,
    description: app.tldr,
    url: pageUrl,
    inLanguage: config.lang,
    datePublished: app.publishedAt,
    dateModified: app.updatedAt,
    image: `${config.siteUrl}/${config.target === 'cn' ? 'og-default.png' : 'og-global.png'}`,
    author: {
      '@type': 'Person',
      name: app.reviewAuthor,
      worksFor: { '@id': orgId },
    },
    publisher: { '@id': orgId },
    about: { '@id': softwareId },
    keywords: app.tags.join(', '),
  };

  const graph: JsonLdNode[] = [
    ...buildCoreNodes(config),
    buildBreadcrumbNode(breadcrumbs, pageUrl),
    softwareNode,
    reviewNode,
    techArticleNode,
  ];

  if (app.video) {
    const thumbAbsolute = app.video.thumbnailUrl.startsWith('http')
      ? app.video.thumbnailUrl
      : `${config.siteUrl}${app.video.thumbnailUrl}`;

    const videoNode: JsonLdNode = {
      '@type': 'VideoObject',
      '@id': videoId,
      name: app.video.title,
      description: app.video.description,
      thumbnailUrl: [thumbAbsolute],
      uploadDate: app.video.uploadDate,
      duration: app.video.durationIso,
      embedUrl: app.video.embedUrl,
      contentUrl: app.video.watchUrl,
      about: { '@id': softwareId },
      publisher: { '@id': orgId },
      ...(app.video.chapters.length > 0
        ? {
            hasPart: app.video.chapters.map((chapter) => ({
              '@type': 'Clip',
              name: chapter.name,
              startOffset: chapter.startOffset,
              ...(chapter.endOffset !== undefined ? { endOffset: chapter.endOffset } : {}),
              url: `${pageUrl}#t=${chapter.startOffset}`,
            })),
          }
        : {}),
    };
    graph.push(videoNode);
  }

  const synthesizedFaqs: FaqItem[] = [...app.faqs];
  const hasFreeQ = synthesizedFaqs.some((f) => /免费|收费|free|price|cost/i.test(f.question));
  if (!hasFreeQ) {
    synthesizedFaqs.push(
      config.target === 'cn'
        ? {
            question: `${app.name} 免费无广告吗？支持哪些系统平台？`,
            answer: `${app.name} 当前实测版本 v${app.version}，收费模式为「${app.pricingLabel}」（${app.license}），纯净状态：${app.adFreeNote}，支持 ${app.platforms.map(formatOsLabel).join('、')} 平台。`,
          }
        : {
            question: `Is ${app.name} free and ad-free, and which platforms does it support?`,
            answer: `${app.name} v${app.version} (${app.license}) is ${app.pricingLabel}. Ad-free status: ${app.adFreeNote}. Supported platforms: ${app.platforms.map(formatOsLabel).join(', ')}.`,
          },
    );
  }

  if (synthesizedFaqs.length > 0) {
    const faqNode: JsonLdNode = {
      '@type': 'FAQPage',
      '@id': faqId,
      about: { '@id': softwareId },
      mainEntity: synthesizedFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    };
    graph.push(faqNode);
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function buildTutorialEpisodeGraph(
  series: TutorialSeries,
  episode: TutorialEpisode,
  breadcrumbs: BreadcrumbItem[],
  config: SiteTargetConfig,
): Record<string, unknown> {
  const seriesUrl = `${config.siteUrl}/tutorials/${series.slug}/`;
  const episodeUrl = `${config.siteUrl}/tutorials/${series.slug}/${episode.slug}/`;
  const orgId = `${config.siteUrl}/#organization`;
  const courseId = `${seriesUrl}#course`;
  const videoId = `${episodeUrl}#video`;
  const learningId = `${episodeUrl}#learning-resource`;

  const courseNode: JsonLdNode = {
    '@type': 'Course',
    '@id': courseId,
    name: series.title,
    description: series.summary,
    url: seriesUrl,
    inLanguage: config.lang,
    educationalLevel: series.difficulty,
    isAccessibleForFree: true,
    provider: { '@id': orgId },
    instructor: {
      '@type': 'Person',
      name: series.instructor,
    },
    numberOfCredits: series.episodes.length,
    hasPart: series.episodes.map((ep) => ({
      '@type': 'LearningResource',
      name: ep.title,
      position: ep.episodeNumber,
      url: `${config.siteUrl}/tutorials/${series.slug}/${ep.slug}/`,
    })),
  };

  const videoNode: JsonLdNode = {
    '@type': 'VideoObject',
    '@id': videoId,
    name: `${series.title} — ${episode.title}`,
    description: episode.summary,
    thumbnailUrl: [`${config.siteUrl}/favicon.svg`],
    uploadDate: series.updatedAt,
    duration: secondsToIsoDuration(episode.durationSeconds),
    embedUrl: episode.embedUrl,
    contentUrl: episode.watchUrl ?? episodeUrl,
    isPartOf: { '@id': courseId },
    publisher: { '@id': orgId },
    ...(episode.timestamps.length > 0
      ? {
          hasPart: episode.timestamps.map((ts) => ({
            '@type': 'Clip',
            name: ts.label,
            startOffset: ts.seconds,
            url: `${episodeUrl}#t=${ts.seconds}`,
          })),
        }
      : {}),
  };

  const learningResourceNode: JsonLdNode = {
    '@type': 'LearningResource',
    '@id': learningId,
    name: episode.title,
    description: episode.summary,
    url: episodeUrl,
    inLanguage: config.lang,
    educationalLevel: series.difficulty,
    learningResourceType: 'Video Tutorial Episode',
    isAccessibleForFree: episode.freePreview,
    isPartOf: { '@id': courseId },
    teaches: episode.keyTakeaways,
    timeRequired: secondsToIsoDuration(episode.durationSeconds),
    video: { '@id': videoId },
    author: {
      '@type': 'Person',
      name: series.instructor,
      worksFor: { '@id': orgId },
    },
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...buildCoreNodes(config),
      buildBreadcrumbNode(breadcrumbs, episodeUrl),
      courseNode,
      videoNode,
      learningResourceNode,
    ],
  };
}

export function buildTutorialHubGraph(
  pageUrl: string,
  pageTitle: string,
  pageDescription: string,
  breadcrumbs: BreadcrumbItem[],
  seriesList: TutorialSeries[],
  config: SiteTargetConfig,
): Record<string, unknown> {
  const orgId = `${config.siteUrl}/#organization`;
  const itemListNode: JsonLdNode = {
    '@type': 'ItemList',
    '@id': `${pageUrl}#courses`,
    name: pageTitle,
    description: pageDescription,
    numberOfItems: seriesList.length,
    itemListElement: seriesList.map((series, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Course',
        name: series.title,
        description: series.summary,
        url: `${config.siteUrl}/tutorials/${series.slug}/`,
        provider: { '@id': orgId },
      },
    })),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...buildCoreNodes(config),
      buildBreadcrumbNode(breadcrumbs, pageUrl),
      itemListNode,
    ],
  };
}

export function buildListPageGraph(
  pageUrl: string,
  pageTitle: string,
  pageDescription: string,
  breadcrumbs: BreadcrumbItem[],
  apps: SoftwareApp[],
  config: SiteTargetConfig,
  faqs?: FaqItem[],
): Record<string, unknown> {
  const itemListId = `${pageUrl}#itemlist`;
  const collectionPageNode: JsonLdNode = {
    '@type': 'CollectionPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: pageTitle,
    description: pageDescription,
    inLanguage: config.lang,
    isPartOf: { '@id': `${config.siteUrl}/#website` },
    mainEntity: { '@id': itemListId },
  };

  const itemListNode: JsonLdNode = {
    '@type': 'ItemList',
    '@id': itemListId,
    name: pageTitle,
    description: pageDescription,
    numberOfItems: apps.length,
    itemListElement: apps.map((app, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `${config.siteUrl}/app/${app.slug}/`,
      name: app.name,
      description: app.tldr,
    })),
  };

  const graph: JsonLdNode[] = [
    ...buildCoreNodes(config),
    buildBreadcrumbNode(breadcrumbs, pageUrl),
    collectionPageNode,
    itemListNode,
  ];

  if (faqs && faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function buildArticleFaqGraph(params: {
  pageUrl: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  faqs: FaqItem[];
  dateModified: string;
  keywords?: string[];
  config: SiteTargetConfig;
}): Record<string, unknown> {
  const { pageUrl, title, description, breadcrumbs, faqs, dateModified, keywords, config } = params;
  const orgId = `${config.siteUrl}/#organization`;
  const graph: JsonLdNode[] = [
    ...buildCoreNodes(config),
    buildBreadcrumbNode(breadcrumbs, pageUrl),
    {
      '@type': 'TechArticle',
      '@id': `${pageUrl}#article`,
      headline: title,
      description,
      url: pageUrl,
      inLanguage: config.lang,
      datePublished: dateModified,
      dateModified,
      image: `${config.siteUrl}/${config.target === 'cn' ? 'og-default.png' : 'og-global.png'}`,
      author: { '@type': 'Person', name: config.authorName, worksFor: { '@id': orgId } },
      publisher: { '@id': orgId },
      ...(keywords && keywords.length > 0 ? { keywords: keywords.join(', ') } : {}),
    },
  ];

  if (faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
