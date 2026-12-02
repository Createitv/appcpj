import type { PlatformOS, SiteTarget, SiteTargetConfig } from '@app-picks/shared';

export function resolveSiteTarget(): SiteTarget {
  const raw =
    (typeof process !== 'undefined' ? process.env.SITE_TARGET : undefined) ||
    import.meta.env.SITE_TARGET ||
    'cn';
  return raw === 'global' ? 'global' : 'cn';
}

export const SITE_TARGET: SiteTarget = resolveSiteTarget();

const SITE_URL_OVERRIDE =
  (typeof process !== 'undefined' ? process.env.SITE_URL : undefined) ||
  import.meta.env.SITE_URL;

export const SITE_CONFIGS: Record<SiteTarget, SiteTargetConfig> = {
  cn: {
    target: 'cn',
    siteName: '小众严选 App Picks',
    siteTagline: '发现免费、开源、无广告的跨平台好软件',
    siteUrl: (SITE_URL_OVERRIDE || 'https://app-picks.cn').replace(/\/+$/, ''),
    locale: 'zh_CN',
    lang: 'zh-CN',
    theme: 'cn',
    description:
      '小众严选（App Picks）专注实测推荐 Windows、macOS、iOS 与 Android 免费开源软件与上手视频教程，拒绝全家桶与广告弹窗。',
    organizationName: '小众严选 App Picks 编辑部',
    organizationUrl: (SITE_URL_OVERRIDE || 'https://app-picks.cn').replace(/\/+$/, ''),
    authorName: '林澈 · 小众严选编辑部',
    pagefindLang: 'zh',
    robotsAllowedBots: [
      'Baiduspider',
      'Bingbot',
      'Bytespider',
      'Sogou web spider',
      '360Spider',
      'YisouSpider',
    ],
    navLinks: [
      { label: '全部', href: '/' },
      { label: 'Windows', href: '/windows/' },
      { label: 'macOS', href: '/macos/' },
      { label: 'iOS', href: '/ios/' },
      { label: 'Android', href: '/android/' },
      { label: '开源免费', href: '/open-source/' },
      { label: '视频教程', href: '/videos/' },
      { label: '精选合集', href: '/collections/zhuangji-bibei/' },
    ],
  },
  global: {
    target: 'global',
    siteName: 'App Picks',
    siteTagline: 'Hand-Tested Open-Source & Indie Software Reviews',
    siteUrl: (SITE_URL_OVERRIDE || 'https://app-picks.dev').replace(/\/+$/, ''),
    locale: 'en_US',
    lang: 'en',
    theme: 'global',
    description:
      'App Picks is an independent software discovery publication reviewing fast, ad-free, open-source and indie apps across Windows, macOS, iOS, and Android.',
    organizationName: 'App Picks Editorial',
    organizationUrl: (SITE_URL_OVERRIDE || 'https://app-picks.dev').replace(/\/+$/, ''),
    authorName: 'Alex Mercer · App Picks Editorial',
    pagefindLang: 'en',
    robotsAllowedBots: [
      'Googlebot',
      'Bingbot',
      'OAI-SearchBot',
      'GPTBot',
      'PerplexityBot',
      'ClaudeBot',
      'Google-Extended',
    ],
    navLinks: [
      { label: 'All Picks', href: '/' },
      { label: 'Windows', href: '/windows/' },
      { label: 'macOS', href: '/macos/' },
      { label: 'iOS', href: '/ios/' },
      { label: 'Android', href: '/android/' },
      { label: 'Open Source', href: '/open-source/' },
      { label: 'Video Guides', href: '/videos/' },
      { label: 'Collections', href: '/collections/indie-essentials/' },
    ],
  },
};

export const siteConfig: SiteTargetConfig = SITE_CONFIGS[SITE_TARGET];

export const PLATFORM_LABELS: Record<SiteTarget, Record<PlatformOS, string>> = {
  cn: {
    windows: 'Windows',
    macos: 'macOS',
    ios: 'iOS',
    android: 'Android',
  },
  global: {
    windows: 'Windows',
    macos: 'macOS',
    ios: 'iOS',
    android: 'Android',
  },
};

export interface UiDictionary {
  homeHeroTitle: string;
  homeHeroSubtitle: string;
  searchPlaceholder: string;
  searchButtonLabel: string;
  searchNoResults: string;
  searchHint: string;
  latestReviewsTitle: string;
  featuredCollectionsTitle: string;
  browseByPlatformTitle: string;
  browseByCategoryTitle: string;
  openSourceBadge: string;
  adFreeBadge: string;
  videoBadge: string;
  verifiedLabel: string;
  ratingLabel: string;
  versionLabel: string;
  readReviewCta: string;
  markdownTwinLabel: string;
  quickVerdictTitle: string;
  factSheetTitle: string;
  factSheetCaptionSuffix: string;
  colAttribute: string;
  colValue: string;
  rowPlatforms: string;
  rowVersion: string;
  rowSize: string;
  rowOsRequirements: string;
  rowLicense: string;
  rowPricing: string;
  rowAdFree: string;
  rowNetwork: string;
  rowTestedEnv: string;
  rowVerifiedDate: string;
  decisionTitle: string;
  bestForTitle: string;
  skipIfTitle: string;
  editorialReviewTitle: string;
  videoSectionTitle: string;
  videoPlayButton: string;
  videoZeroJsNotice: string;
  videoChaptersTitle: string;
  videoWatchExternal: string;
  comparisonTitleSuffix: string;
  comparisonCaptionSuffix: string;
  comparisonViewAllAlternatives: string;
  colAppName: string;
  colPricing: string;
  colOpenSource: string;
  colAdFree: string;
  colPlatforms: string;
  colRating: string;
  yesLabel: string;
  noLabel: string;
  faqSectionTitle: string;
  downloadSectionTitle: string;
  downloadSafetyNote: string;
  extractCodeLabel: string;
  copyCommandLabel: string;
  copiedLabel: string;
  changelogTitle: string;
  commentsTitle: string;
  commentsStandbyNote: string;
  breadcrumbHome: string;
  thinHubNoticeTitle: string;
  thinHubNoticeBody: string;
  alternativesPageTitleSuffix: string;
  alternativesSubtitlePrefix: string;
  alternativesCurrentBadge: string;
  openSourcePageTitle: string;
  openSourcePageSubtitle: string;
  videosPageTitle: string;
  videosPageSubtitle: string;
  collectionCountSuffix: string;
  footerRss: string;
  footerLlms: string;
  footerSitemap: string;
  footerCopyright: string;
  appsCountUnit: string;
}

const DICTIONARIES: Record<SiteTarget, UiDictionary> = {
  cn: {
    homeHeroTitle: '实测精选 · 免费开源与小众效率软件库',
    homeHeroSubtitle:
      '只收录编辑部真机验证过的纯净工具，覆盖 Windows / macOS / iOS / Android，附带官方直链、国内高速镜像与避坑视频教程。',
    searchPlaceholder: '搜索软件名、功能场景或平替（如 LocalSend、截图、笔记）...',
    searchButtonLabel: '站内检索',
    searchNoResults: '未找到匹配软件，换个关键词试试。',
    searchHint: '支持 Pagefind 静态全文中文分词检索，无需联网等待。',
    latestReviewsTitle: '最新实测评测',
    featuredCollectionsTitle: '精选装机合集',
    browseByPlatformTitle: '按平台筛选',
    browseByCategoryTitle: '软件分类导航',
    openSourceBadge: '开源免费',
    adFreeBadge: '实测无广告',
    videoBadge: '含视频教程',
    verifiedLabel: '实测验证',
    ratingLabel: '编辑评分',
    versionLabel: '当前版本',
    readReviewCta: '查看实测与下载 →',
    markdownTwinLabel: 'LLM Markdown 孪生版 (.md)',
    quickVerdictTitle: '编辑部一句话结论',
    factSheetTitle: '核心参数与实测信息表',
    factSheetCaptionSuffix: '软件核心规格与编辑部实测数据表',
    colAttribute: '规格项',
    colValue: '实测详情',
    rowPlatforms: '支持平台',
    rowVersion: '实测版本',
    rowSize: '安装包体积',
    rowOsRequirements: '系统版本要求',
    rowLicense: '授权协议',
    rowPricing: '收费模式',
    rowAdFree: '纯净无广告状态',
    rowNetwork: '网络依赖',
    rowTestedEnv: '编辑部实测环境',
    rowVerifiedDate: '最近核验日期',
    decisionTitle: '决策边界：推荐谁装 vs 不适合谁',
    bestForTitle: '推荐谁安装（Best For）',
    skipIfTitle: '不适合谁（Skip If）',
    editorialReviewTitle: '编辑部上手评测与配置建议',
    videoSectionTitle: '上手视频教程与分步时间轴',
    videoPlayButton: '点击加载视频播放器',
    videoZeroJsNotice: '零第三方预加载脚本：点击播放后才加载 B 站播放器，保障首屏极速体验。',
    videoChaptersTitle: '分步操作时间轴（点击直达对应秒数）',
    videoWatchExternal: '前往 B 站原页观看 ↗',
    comparisonTitleSuffix: 'vs 同类平替横向对比',
    comparisonCaptionSuffix: '与同类热门替代软件的核心参数对比矩阵',
    comparisonViewAllAlternatives: '查看完整平替对比页 →',
    colAppName: '软件名称',
    colPricing: '收费模式',
    colOpenSource: '开源',
    colAdFree: '无广告',
    colPlatforms: '支持平台',
    colRating: '评分',
    yesLabel: '是',
    noLabel: '否',
    faqSectionTitle: '常见问题解答（FAQ）',
    downloadSectionTitle: '纯净下载渠道与校验信息',
    downloadSafetyNote: '优先推荐官方网站与 GitHub Releases 原版包；国内网盘分流均已核对原版签名。',
    extractCodeLabel: '提取码',
    copyCommandLabel: '复制命令',
    copiedLabel: '已复制',
    changelogTitle: '近期版本更新记录',
    commentsTitle: '社区讨论与排错反馈',
    commentsStandbyNote:
      '自托管 Artalk 评论系统已预留挂载点：配置 PUBLIC_ARTALK_SERVER 与 PUBLIC_ARTALK_SITE 后自动启用。',
    breadcrumbHome: '首页',
    thinHubNoticeTitle: '内容扩充中（Anti-Thin-Content 质量保护已生效）',
    thinHubNoticeBody:
      '当前细分频道收录软件尚不足 3 款，系统已自动输出 noindex, follow 并暂不提交至搜索引擎 Sitemap，待收录满 3 款实测软件后自动放开收录。',
    alternativesPageTitleSuffix: '同类平替与替代软件对比',
    alternativesSubtitlePrefix: '如果你正在寻找替代',
    alternativesCurrentBadge: '当前基准',
    openSourcePageTitle: '开源免费软件精选',
    openSourcePageSubtitle: '代码公开可审计、零广告弹窗、不强制绑定云账号的高口碑开源工具。',
    videosPageTitle: '软件上手视频教程专区',
    videosPageSubtitle: '每一篇视频教程均配有结构化时间轴步骤，零首屏第三方播放器拖慢。',
    collectionCountSuffix: '款精选软件',
    footerRss: 'RSS 订阅',
    footerLlms: 'llms.txt (AI 索引)',
    footerSitemap: '站点地图',
    footerCopyright: '小众严选 App Picks · 开源纯 Web 软件发现与评测平台',
    appsCountUnit: '款软件',
  },
  global: {
    homeHeroTitle: 'Independent, Ad-Free Software Picks',
    homeHeroSubtitle:
      'Hands-on reviews of fast, open-source, and indie utilities across Windows, macOS, iOS, and Android—with verified installers, Homebrew/Winget commands, and zero bloatware.',
    searchPlaceholder: 'Search apps, use cases, or alternatives (e.g. LocalSend, Obsidian, Raycast)...',
    searchButtonLabel: 'Search',
    searchNoResults: 'No matching apps found. Try another keyword.',
    searchHint: 'Powered by static Pagefind full-text indexing with zero external tracking.',
    latestReviewsTitle: 'Latest Hands-On Reviews',
    featuredCollectionsTitle: 'Curated Collections',
    browseByPlatformTitle: 'Browse by OS',
    browseByCategoryTitle: 'Categories',
    openSourceBadge: 'Open Source',
    adFreeBadge: 'Ad-Free',
    videoBadge: 'Video Guide',
    verifiedLabel: 'Verified',
    ratingLabel: 'Editorial Score',
    versionLabel: 'Version',
    readReviewCta: 'Read Review & Download →',
    markdownTwinLabel: 'LLM Markdown Twin (.md)',
    quickVerdictTitle: 'Quick Verdict',
    factSheetTitle: 'Technical Fact Sheet',
    factSheetCaptionSuffix: 'Verified specifications and lab environment data',
    colAttribute: 'Specification',
    colValue: 'Verified Details',
    rowPlatforms: 'Platforms',
    rowVersion: 'Tested Version',
    rowSize: 'Installer Size',
    rowOsRequirements: 'OS Requirements',
    rowLicense: 'License',
    rowPricing: 'Pricing Model',
    rowAdFree: 'Ad-Free Status',
    rowNetwork: 'Network Requirement',
    rowTestedEnv: 'Lab Test Environment',
    rowVerifiedDate: 'Last Verified',
    decisionTitle: 'Decision Guide: Best For vs. Skip If',
    bestForTitle: 'Best For',
    skipIfTitle: 'Skip If',
    editorialReviewTitle: 'Hands-On Editorial Review',
    videoSectionTitle: 'Video Walkthrough & Step-by-Step Chapters',
    videoPlayButton: 'Click to Load Video Player',
    videoZeroJsNotice:
      'Zero third-party JS before click: YouTube privacy-enhanced iframe loads only when you press play.',
    videoChaptersTitle: 'Jump to Timestamp Chapter',
    videoWatchExternal: 'Watch on YouTube ↗',
    comparisonTitleSuffix: 'vs. Top Alternatives',
    comparisonCaptionSuffix: 'Side-by-side comparison matrix against peer apps',
    comparisonViewAllAlternatives: 'Open Full Alternatives Hub →',
    colAppName: 'App',
    colPricing: 'Pricing',
    colOpenSource: 'Open Source',
    colAdFree: 'Ad-Free',
    colPlatforms: 'Platforms',
    colRating: 'Score',
    yesLabel: 'Yes',
    noLabel: 'No',
    faqSectionTitle: 'Frequently Asked Questions',
    downloadSectionTitle: 'Verified Downloads & CLI Install',
    downloadSafetyNote:
      'All links point directly to official vendor portals, GitHub Releases, Homebrew Casks, or Winget manifests.',
    extractCodeLabel: 'Code',
    copyCommandLabel: 'Copy CLI',
    copiedLabel: 'Copied',
    changelogTitle: 'Recent Version History',
    commentsTitle: 'Community Notes',
    commentsStandbyNote:
      'Optional Artalk comments hook ready: set PUBLIC_ARTALK_SERVER to enable self-hosted discussions.',
    breadcrumbHome: 'Home',
    thinHubNoticeTitle: 'Curating This Hub (Anti-Thin-Content Gate Active)',
    thinHubNoticeBody:
      'This programmatic hub currently lists fewer than the minimum threshold of apps, so it automatically outputs noindex, follow and stays out of Sitemaps until enough verified reviews are published.',
    alternativesPageTitleSuffix: 'Alternatives & Comparison',
    alternativesSubtitlePrefix: 'Comparing verified alternatives to',
    alternativesCurrentBadge: 'Baseline',
    openSourcePageTitle: 'Open-Source Software Picks',
    openSourcePageSubtitle:
      'Auditable, community-maintained apps with transparent licenses and zero adware.',
    videosPageTitle: 'Hands-On Video Walkthroughs',
    videosPageSubtitle:
      'Concise setup guides paired with clickable chapter transcripts and zero preloaded embed bloat.',
    collectionCountSuffix: 'Curated Picks',
    footerRss: 'RSS Feed',
    footerLlms: 'llms.txt (AI Index)',
    footerSitemap: 'Sitemap Index',
    footerCopyright: 'App Picks · Open-Source Web Software Discovery Platform',
    appsCountUnit: 'apps',
  },
};

export const ui: UiDictionary = DICTIONARIES[SITE_TARGET];

export function formatOsLabel(os: PlatformOS): string {
  return PLATFORM_LABELS[SITE_TARGET][os];
}

export function formatSeconds(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
