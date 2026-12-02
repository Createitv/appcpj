import type {
  Category,
  SiteTargetConfig,
  SoftwareApp,
} from '@app-picks/shared';
import { formatOsLabel } from '../config/sites.js';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

type JsonLdNode = Record<string, unknown>;

export function buildCoreNodes(config: SiteTargetConfig): JsonLdNode[] {
  const orgId = `${config.siteUrl}/#organization`;
  const websiteId = `${config.siteUrl}/#website`;

  return [
    {
      '@type': 'Organization',
      '@id': orgId,
      name: config.organizationName,
      url: config.organizationUrl,
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: config.siteUrl,
      name: config.siteName,
      description: config.description,
      inLanguage: config.lang,
      publisher: { '@id': orgId },
      potentialAction: {
        '@type': 'SearchAction',
        target: `${config.siteUrl}/?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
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

  const graph: JsonLdNode[] = [
    ...buildCoreNodes(config),
    buildBreadcrumbNode(breadcrumbs, pageUrl),
    softwareNode,
    reviewNode,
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

  if (app.faqs.length > 0) {
    const faqNode: JsonLdNode = {
      '@type': 'FAQPage',
      '@id': faqId,
      about: { '@id': softwareId },
      mainEntity: app.faqs.map((faq) => ({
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

export function buildListPageGraph(
  pageUrl: string,
  pageTitle: string,
  pageDescription: string,
  breadcrumbs: BreadcrumbItem[],
  apps: SoftwareApp[],
  config: SiteTargetConfig,
): Record<string, unknown> {
  const itemListNode: JsonLdNode = {
    '@type': 'ItemList',
    '@id': `${pageUrl}#itemlist`,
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

  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...buildCoreNodes(config),
      buildBreadcrumbNode(breadcrumbs, pageUrl),
      itemListNode,
    ],
  };
}
