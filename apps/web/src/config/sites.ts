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
    siteName: '小众严选',
    siteTagline: '跨平台纯净开源软件与实测评测',
    siteUrl: (SITE_URL_OVERRIDE || 'https://app-picks.cn').replace(/\/+$/, ''),
    locale: 'zh_CN',
    lang: 'zh-CN',
    theme: 'cn',
    description:
      '小众严选（App Picks）专注实测推荐 iOS、Windows、macOS、Android 与 Linux 免费开源软件与上手视频教程，拒绝全家桶与广告弹窗。',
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
      { label: 'iOS', href: '/ios/' },
      { label: 'Windows', href: '/windows/' },
      { label: 'macOS', href: '/macos/' },
      { label: 'Android', href: '/android/' },
      { label: 'Linux', href: '/linux/' },
      { label: '开源免费', href: '/open-source/' },
      { label: '视频教程', href: '/videos/' },
      { label: '装机合集', href: '/collections/zhuangji-bibei/' },
    ],
  },
  global: {
    target: 'global',
    siteName: 'App Picks',
    siteTagline: 'Independent Open-Source & Indie Software Reviews',
    siteUrl: (SITE_URL_OVERRIDE || 'https://app-picks.dev').replace(/\/+$/, ''),
    locale: 'en_US',
    lang: 'en',
    theme: 'global',
    description:
      'App Picks is an independent software publication reviewing fast, ad-free, open-source and indie apps across iOS, Windows, macOS, Android, and Linux.',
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
      { label: 'iOS', href: '/ios/' },
      { label: 'Windows', href: '/windows/' },
      { label: 'macOS', href: '/macos/' },
      { label: 'Android', href: '/android/' },
      { label: 'Linux', href: '/linux/' },
      { label: 'Open Source', href: '/open-source/' },
      { label: 'Video Guides', href: '/videos/' },
      { label: 'Collections', href: '/collections/indie-essentials/' },
    ],
  },
};

export const siteConfig: SiteTargetConfig = SITE_CONFIGS[SITE_TARGET];

export const PLATFORM_LABELS: Record<SiteTarget, Record<PlatformOS, string>> = {
  cn: {
    ios: 'iOS',
    windows: 'Windows',
    macos: 'macOS',
    android: 'Android',
    linux: 'Linux',
  },
  global: {
    ios: 'iOS',
    windows: 'Windows',
    macos: 'macOS',
    android: 'Android',
    linux: 'Linux',
  },
};

export const PLATFORM_ZONE_DESCRIPTIONS: Record<SiteTarget, Record<PlatformOS, string>> = {
  cn: {
    ios: 'iPhone / iPad 纯净独立应用与 Safari 扩展',
    windows: '零广告装机神器、绿色便携与效率工具',
    macos: 'Apple Silicon 原生开源工具与生产力利器',
    android: 'F-Droid 开源应用、本地阅读与 Material You 好物',
    linux: 'Ubuntu / Fedora / Arch 跨端开源桌面生态',
  },
  global: {
    ios: 'Ad-free iPhone & iPad utilities and indie apps',
    windows: 'Fast, portable Windows tools with Winget CLI',
    macos: 'Native Apple Silicon utilities with Homebrew Casks',
    android: 'Open-source F-Droid apps & local-first Android picks',
    linux: 'Open-source desktop apps for Ubuntu, Fedora & Arch',
  },
};

export interface UiDictionary {
  wordmark: string;
  headerCollectionsBtn: string;
  headerVideosBtn: string;
  headerSubscribeBtn: string;
  headerAiIndexBtn: string;
  searchPlaceholder: string;
  searchInPrefix: string;
  searchNoResults: string;
  searchHint: string;
  exploreCategoriesLabel: string;
  tabForYou: string;
  tabLatest: string;
  tabVideos: string;
  topicPortalSubtitle: string;
  topicFollowBtn: string;
  topicStatsAppsSuffix: string;
  topicStatsArticlesSuffix: string;
  topicStatsVideoTag: string;
  curatedDigestHeading: string;
  latestStreamHeading: string;
  includedInPrefix: string;
  minReadSuffix: string;
  sidebarPopularTitle: string;
  sidebarSelectedTitle: string;
  sidebarViewCollectionsCta: string;
  sidebarTopicsTitle: string;
  sidebarPlatformsTitle: string;
  sidebarZoneSuffix: string;
  sidebarEnterBtn: string;
  bioOfficialSite: string;
  bioVersion: string;
  bioLicense: string;
  bioPlatforms: string;
  actionRecommendLabel: string;
  actionCommentsLabel: string;
  actionJumpVideoLabel: string;
  actionCopyLinkLabel: string;
  actionCopiedLabel: string;
  openSourceBadge: string;
  adFreeBadge: string;
  videoBadge: string;
  verifiedLabel: string;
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
  downloadPrimaryCta: string;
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
  appsCountUnit: string;
}

const DICTIONARIES: Record<SiteTarget, UiDictionary> = {
  cn: {
    wordmark: '小众严选',
    headerCollectionsBtn: '装机合集',
    headerVideosBtn: '视频教程',
    headerSubscribeBtn: 'RSS 订阅',
    headerAiIndexBtn: 'AI 索引 (llms.txt)',
    searchPlaceholder: '搜索软件、场景或平替...',
    searchInPrefix: '在',
    searchNoResults: '未找到匹配软件，换个关键词试试。',
    searchHint: '支持 Pagefind 静态全文中文分词检索，无需联网等待。',
    exploreCategoriesLabel: '探索分类',
    tabForYou: '编辑精选 For you',
    tabLatest: '最新发布',
    tabVideos: '视频教程',
    topicPortalSubtitle: '探索经实测验证的纯净无广告软件，由 AI 结构化摘要与视频教程驱动。',
    topicFollowBtn: '关注分类',
    topicStatsAppsSuffix: '款收录软件',
    topicStatsArticlesSuffix: '篇实测长文',
    topicStatsVideoTag: '含视频演示',
    curatedDigestHeading: '编辑部主题导读',
    latestStreamHeading: '最新发布',
    includedInPrefix: '收录于',
    minReadSuffix: '分钟阅读',
    sidebarPopularTitle: '本周热门评测',
    sidebarSelectedTitle: '编辑严选推荐',
    sidebarViewCollectionsCta: '查看全部装机合集 →',
    sidebarTopicsTitle: '细分功能标签',
    sidebarPlatformsTitle: '系统平台专区',
    sidebarZoneSuffix: '专区',
    sidebarEnterBtn: '进入',
    bioOfficialSite: '访问官方网站 ↗',
    bioVersion: '当前版本',
    bioLicense: '授权协议',
    bioPlatforms: '支持平台',
    actionRecommendLabel: '推荐',
    actionCommentsLabel: '讨论',
    actionJumpVideoLabel: '视频',
    actionCopyLinkLabel: '复制链接',
    actionCopiedLabel: '已复制',
    openSourceBadge: '开源免费',
    adFreeBadge: '实测无广告',
    videoBadge: '含视频教程',
    verifiedLabel: '实测验证',
    markdownTwinLabel: '.md 孪生版',
    quickVerdictTitle: '编辑部一句话定义（TL;DR）',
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
    decisionTitle: '决策边界：推荐谁安装 vs 不适合谁',
    bestForTitle: '推荐谁安装（Best For）',
    skipIfTitle: '不适合谁（Skip If）',
    editorialReviewTitle: '编辑部深度上手评测',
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
    downloadPrimaryCta: '立即下载',
    downloadSafetyNote: '优先推荐官方网站与 GitHub Releases 原版包；国内网盘分流均已核对原版签名。',
    extractCodeLabel: '提取码',
    copyCommandLabel: '复制命令',
    copiedLabel: '已复制',
    changelogTitle: '近期版本更新记录',
    commentsTitle: '社区讨论与排错反馈',
    commentsStandbyNote: '自托管 Artalk 评论挂载点已就绪：配置 PUBLIC_ARTALK_SERVER 与 PUBLIC_ARTALK_SITE 后自动启用。',
    breadcrumbHome: '首页',
    thinHubNoticeTitle: '内容扩充中（Anti-Thin-Content 质量保护已生效）',
    thinHubNoticeBody: '当前细分频道收录软件尚不足 3 款，系统已自动输出 noindex, follow 并暂不提交至搜索引擎 Sitemap，待收录满 3 款实测软件后自动放开收录。',
    alternativesPageTitleSuffix: '同类平替与替代软件对比',
    alternativesSubtitlePrefix: '如果你正在寻找替代',
    alternativesCurrentBadge: '当前基准',
    openSourcePageTitle: '开源免费软件精选',
    openSourcePageSubtitle: '代码公开可审计、零广告弹窗、不强制绑定云账号的高口碑开源工具。',
    videosPageTitle: '软件上手视频教程专区',
    videosPageSubtitle: '每一篇视频教程均配有结构化时间轴步骤，零首屏第三方播放器拖慢。',
    collectionCountSuffix: '款精选软件',
    footerRss: 'RSS',
    footerLlms: 'llms.txt',
    footerSitemap: 'Sitemap',
    appsCountUnit: '款软件',
  },
  global: {
    wordmark: 'App Picks',
    headerCollectionsBtn: 'Collections',
    headerVideosBtn: 'Videos',
    headerSubscribeBtn: 'Subscribe',
    headerAiIndexBtn: 'llms.txt',
    searchPlaceholder: 'Search apps, categories, or alternatives...',
    searchInPrefix: 'In',
    searchNoResults: 'No matching apps found. Try another keyword.',
    searchHint: 'Static Pagefind full-text index — fast and zero tracking.',
    exploreCategoriesLabel: 'Explore topics',
    tabForYou: 'For you',
    tabLatest: 'Latest',
    tabVideos: 'Video guides',
    topicPortalSubtitle:
      'Discover hand-tested, ad-free software verified with structured specs, alternatives, and video walkthroughs.',
    topicFollowBtn: 'Follow topic',
    topicStatsAppsSuffix: 'verified apps',
    topicStatsArticlesSuffix: 'editorial reviews',
    topicStatsVideoTag: 'with video guides',
    curatedDigestHeading: 'Editorial Digest',
    latestStreamHeading: 'Latest Reviews',
    includedInPrefix: 'In',
    minReadSuffix: 'min read',
    sidebarPopularTitle: 'Popular this week',
    sidebarSelectedTitle: 'Selected by Editor',
    sidebarViewCollectionsCta: 'See curated collections →',
    sidebarTopicsTitle: 'Recommended topics',
    sidebarPlatformsTitle: 'Browse by OS',
    sidebarZoneSuffix: 'Hub',
    sidebarEnterBtn: 'Explore',
    bioOfficialSite: 'Official website ↗',
    bioVersion: 'Version',
    bioLicense: 'License',
    bioPlatforms: 'Platforms',
    actionRecommendLabel: 'Picks',
    actionCommentsLabel: 'Notes',
    actionJumpVideoLabel: 'Video',
    actionCopyLinkLabel: 'Copy link',
    actionCopiedLabel: 'Copied',
    openSourceBadge: 'Open Source',
    adFreeBadge: 'Ad-Free',
    videoBadge: 'Video Guide',
    verifiedLabel: 'Verified',
    markdownTwinLabel: '.md twin',
    quickVerdictTitle: 'Quick Verdict (TL;DR)',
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
    downloadPrimaryCta: 'Download Now',
    downloadSafetyNote:
      'All links point directly to official vendor portals, GitHub Releases, Homebrew Casks, Winget, or F-Droid.',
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
    footerRss: 'RSS',
    footerLlms: 'llms.txt',
    footerSitemap: 'Sitemap',
    appsCountUnit: 'apps',
  },
};

export const ui: UiDictionary = DICTIONARIES[SITE_TARGET];

export function formatOsLabel(os: PlatformOS): string {
  return PLATFORM_LABELS[SITE_TARGET][os];
}

export function formatOsDescription(os: PlatformOS): string {
  return PLATFORM_ZONE_DESCRIPTIONS[SITE_TARGET][os];
}

export function formatSeconds(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
