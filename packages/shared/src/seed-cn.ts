import type { Category, SoftwareApp, TopicCollection } from './schemas.js';
import { CN_AI_APPS, CN_EXTENSION_APPS } from './seed-cn-ai-ext.js';

export const CN_CATEGORIES: Category[] = [
  {
    slug: 'ai-tools',
    siteTarget: 'cn',
    name: 'AI 产品',
    description: '本地离线大模型运行底座、多模型桌面聚合客户端、开源语音转字幕与 AI 画质修复工具。',
    seoDescription: '精选免费开源、支持本地离线模型与多模型聚合的桌面及浏览器 AI 工具实测评测。',
  },
  {
    slug: 'browser-extensions',
    siteTarget: 'cn',
    name: '浏览器插件',
    description: 'Chrome、Edge、Firefox 与 Safari 必备开源广告拦截、用户脚本、网页归档与全键盘效率扩展。',
    seoDescription: '精选零广告、开源无遥测的 Chrome/Edge/Firefox/Safari 高口碑浏览器扩展插件推荐。',
  },
  {
    slug: 'utilities',
    siteTarget: 'cn',
    name: '系统工具',
    description: '局域网传文件、截图标注、极速搜索、压缩解压、窗口管理与深度卸载等高频效率工具。',
    seoDescription: '精选无广告、轻量化、开源免费的系统工具，覆盖 iOS、Windows、macOS、Android 与 Linux。',
  },
  {
    slug: 'productivity',
    siteTarget: 'cn',
    name: '效率工具',
    description: '本地优先 Markdown 知识库、双语网页翻译、极速键盘启动器与跨端协同工具。',
    seoDescription: '高口碑效率软件与个人知识库工具实测推荐。',
  },
  {
    slug: 'media',
    siteTarget: 'cn',
    name: '影音媒体',
    description: '本地 4K HDR 硬件解码播放器、网盘海报墙影视库与轻量开源图库软件。',
    seoDescription: '高口碑无弹窗本地视频播放器与影音管理软件实测推荐。',
  },
  {
    slug: 'reading',
    siteTarget: 'cn',
    name: '阅读写作',
    description: '自定义书源阅读、EPUB/PDF 精排与零丢失纯文本长文写作编辑器。',
    seoDescription: '开源纯净无广告的电子书阅读与长文写作工具精选。',
  },
  {
    slug: 'security',
    siteTarget: 'cn',
    name: '隐私安全',
    description: '开源端到端加密密码管理器、两步验证与可自托管的隐私保护基础设施。',
    seoDescription: '代码开源可审计、端到端加密的跨平台隐私与密码管理工具推荐。',
  },
];

export const CN_APPS: SoftwareApp[] = [
  {
    id: 'cn-localsend',
    slug: 'localsend',
    siteTarget: 'cn',
    name: 'LocalSend',
    subtitle: '跨平台局域网免流量传文件神器（开源版隔空投送）',
    tldr: 'LocalSend 是一款开源免费、无需联网的跨平台局域网文件传输工具，支持 iOS、Windows、macOS、Android 与 Linux 互传原画质文件，无速度限制且零广告。',
    summary:
      '如果你受够了微信传图压缩画质、网盘限速以及不同系统之间无法使用 AirDrop 的痛点，LocalSend 是目前最稳妥的开源平替。只要设备在同一个 Wi-Fi 或热点下，打开即发现，支持文件夹批量互传与剪贴板文本直发。',
    bodyMarkdown: `## 为什么推荐 LocalSend？

日常在 Windows 电脑、MacBook、Linux 工作站与 iPhone / Android 手机之间传大体积视频或原图时，微信不仅限制单文件大小还会强制压缩画质，而传统网盘又要绕道云端上下行。**LocalSend** 基于开源 REST API 与局域网 TLS 加密直连，完全不经过任何第三方服务器。

### 核心实测亮点

- **五大系统全平台通吃**：官方原生打包 iOS、Windows、macOS、Android 与 Linux 客户端，界面与传输协议完全一致。
- **满速局域网直传**：实测千兆 Wi-Fi 6 环境下传输 4.2GB 4K 素材，稳定跑满 **65~88 MB/s**，无需登录账号。
- **网页端临时接收**：对方手机没装 App？打开「通过链接分享」生成局域网地址，浏览器扫码即可下载。

### 上手配置建议

1. 首次在 Windows 或 Linux 打开时，放行防火墙默认端口 \`53317\`（TCP/UDP）。
2. 若在公司多网段 Wi-Fi 下发现不了设备，可在发送页点击「IP 地址」手动输入目标设备的局域网末段数字直连。`,
    platforms: ['ios', 'windows', 'macos', 'android', 'linux'],
    categorySlug: 'utilities',
    tags: ['开源免费', '局域网传输', 'AirDrop平替', '无广告', '跨平台'],
    version: '1.17.0',
    sizeDisplay: 'Win 24.6 MB / Mac 38.2 MB / iOS 29 MB / Android 21.4 MB',
    osRequirements: 'iOS 13+、Windows 10/11、macOS 12+、Android 7.0+、Linux (Flatpak/AppImage)',
    license: 'MIT 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全免费 · 开源无内购',
    adFree: true,
    adFreeNote: '零广告、无追踪 SDK、无账号登录',
    networkRequirement: '纯局域网离线运行（仅需同一 Wi-Fi 或手机热点）',
    openSource: true,
    officialUrl: 'https://localsend.org/zh-CN',
    githubUrl: 'https://github.com/localsend/localsend',
    sameAs: ['https://localsend.org/zh-CN', 'https://github.com/localsend/localsend'],
    testedEnv: 'Windows 11 24H2 + macOS 15.3 + iOS 18.3 + Ubuntu 24.04 实测通过',
    verifiedDate: '2026-11-28',
    publishedAt: '2026-09-10',
    updatedAt: '2026-11-28',
    rating: 4.9,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '同时使用 iPhone、Windows、Mac、安卓与 Linux 的多设备用户',
      '经常互传 4K 原视频、RAW 照片或大体积压缩包的创作者',
      '重视隐私安全、不愿文件经过云端服务器的办公与内网场景',
    ],
    skipIf: [
      '需要跨城市远程异地传文件（LocalSend 仅支持同一局域网）',
      '需要长期多端实时双向增量同步（建议改用 Syncthing）',
    ],
    downloadChannels: [
      { label: '官方网站直链', url: 'https://localsend.org/zh-CN/download', channelType: 'official', note: '全平台最新版，自动识别当前系统' },
      { label: 'GitHub Releases 开源发布页', url: 'https://github.com/localsend/localsend/releases', channelType: 'github', note: '含 Windows 绿色便携版、Linux AppImage 与校验值' },
      { label: '夸克网盘高速分流', url: 'https://pan.quark.cn/s/app-picks-localsend-demo', channelType: 'quark', note: '国内高速镜像（含 Win 绿色版 + Android APK）', extractCode: 'ap26' },
      { label: '蓝奏云轻量直下', url: 'https://app-picks.lanzoum.com/localsend-demo', channelType: 'lanzou', note: '单文件免登录快速下载', extractCode: 'ls17' },
    ],
    video: {
      title: 'LocalSend 3 分钟上手：Windows、Mac 与 iPhone 满速互传配置教程',
      description: '演示 LocalSend 多端安装、Windows 防火墙放行、自动保存免确认以及找不到设备时的手动 IP 直连排错方法。',
      provider: 'bilibili',
      videoId: 'BV1LocalSendDemo01',
      embedUrl: 'https://player.bilibili.com/player.html?bvid=BV1LocalSendDemo01&high_quality=1&danmaku=0',
      watchUrl: 'https://www.bilibili.com/video/BV1LocalSendDemo01',
      durationIso: 'PT3M42S',
      durationDisplay: '03:42',
      uploadDate: '2026-11-20',
      thumbnailUrl: '/images/video-poster-localsend.svg',
      posterAlt: 'LocalSend 局域网全平台互传视频教程封面',
      chapters: [
        { name: '下载绿色版与首次防火墙放行', startOffset: 0, endOffset: 55, summary: '演示在 Windows 11 首次启动时放行 53317 端口。' },
        { name: '电脑与 iPhone 原画质批量传图实测', startOffset: 55, endOffset: 125, summary: '实测 200 张 HEIC 照片与 2GB 4K 视频直传，稳定突破 75 MB/s。' },
        { name: '开启快速保存与网页扫码接收模式', startOffset: 125, endOffset: 175, summary: '未安装客户端的临时设备通过浏览器扫码一键下载。' },
        { name: '公司隔离 Wi-Fi 搜不到设备排错指南', startOffset: 175, endOffset: 222, summary: '排查 AP 隔离与 VPN 虚拟网卡冲突，以及 IP 末段直连。' },
      ],
    },
    faqs: [
      { question: 'LocalSend 找不到同一 Wi-Fi 下的另一台设备怎么办？', answer: '优先关闭两端 VPN 虚拟网卡（TUN 模式），确认 Windows/Linux 防火墙放行 TCP/UDP 53317 端口；若路由器开启 AP 隔离，可在发送页点击「IP 地址」手动直连。' },
      { question: 'LocalSend 传输文件会经过国外服务器吗？', answer: '不会。LocalSend 全程在本地局域网内通过 HTTPS (TLS) 点对点直连传输，断开外网宽带只要路由器开着就能正常传文件。' },
    ],
    changelog: [
      { version: '1.17.0', date: '2026-11-18', highlights: ['优化多网卡 mDNS 广播发现速度', '新增按发送者自动分文件夹保存选项'] },
    ],
    alternativeSlugs: ['kde-connect', 'snipaste', 'everything'],
    featured: true,
    readMinutes: 4,
    recommendCount: 428,
    accentColor: '#0f766e',
    iconBadge: 'LS',
  },
  {
    id: 'cn-vidhub',
    slug: 'vidhub',
    siteTarget: 'cn',
    name: 'VidHub',
    subtitle: '苹果生态高颜值直连阿里云盘、夸克与 WebDAV 影视海报墙播放器',
    tldr: 'VidHub 是一款专为 iOS、iPadOS、macOS 与 Apple TV 打造的本地与网盘影视播放器，支持直连阿里云盘、夸克网盘、SMB 与 Emby，自动刮削高清海报墙。',
    summary:
      '相比订阅费昂贵的 Infuse，VidHub 在国内网盘直连（阿里云盘、百度网盘、115、夸克）与刮削速度上针对中文片库做了深度适配，界面干净流畅，支持 4K HDR 硬解与在线字幕匹配。',
    bodyMarkdown: `## 苹果全家桶直连国内网盘看剧的轻量方案

过去在 iPhone、iPad 或 Mac 上看网盘里的高清电影，往往要先忍受网盘客户端限速或压缩转码，而老牌播放器 Infuse 又缺乏原生国内网盘接入。**VidHub** 直接打通阿里云盘、百度网盘、SMB、WebDAV、Plex 与 Emby，几分钟即可建好私人影院。

### 核心体验亮点

- **极速中文刮削**：接入 TMDB 数据源，剧集自动按季分组、匹配中文简介与演职表，iCloud 自动同步观看进度。
- **杜比视界与 HDR 硬解**：充分调用 Apple 芯片硬件解码引擎，iPhone 播放高码率 MKV 发热控制优秀。
- **零开屏广告**：界面遵循苹果原生设计语言，专注观影本身。`,
    platforms: ['ios', 'macos'],
    categorySlug: 'media',
    tags: ['iOS必备', '网盘播放器', '海报墙', 'Infuse平替'],
    version: '1.7.42',
    sizeDisplay: 'iOS 68.5 MB / macOS 74.2 MB',
    osRequirements: 'iOS 15.0+、iPadOS 15.0+、macOS 12.0+、tvOS 15.0+',
    license: '免费增值（基础播放免费，Pro 可买断）',
    pricing: 'freemium',
    pricingLabel: '免费体验 · Pro 支持买断',
    adFree: true,
    adFreeNote: '零贴片广告、零信息流弹窗',
    networkRequirement: '本地视频可离线；网盘播放与海报刮削需联网',
    openSource: false,
    officialUrl: 'https://okaapps.com/product/1659622164',
    sameAs: ['https://okaapps.com/product/1659622164'],
    testedEnv: 'iOS 18.3 (iPhone 16 Pro) + macOS 15.3 实测通过',
    verifiedDate: '2026-11-27',
    publishedAt: '2026-10-08',
    updatedAt: '2026-11-27',
    rating: 4.8,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '把电影剧集存在阿里云盘、夸克网盘或家庭 NAS 中的苹果生态用户',
      '觉得 Infuse 年费偏高、希望一次买断跨 iPhone/iPad/Mac 同步进度的影迷',
    ],
    skipIf: [
      '仅需要纯粹开源免费的 Mac 本地单文件播放器（macOS 端免费开源优先选 IINA）',
    ],
    downloadChannels: [
      { label: 'App Store 官方下载', url: 'https://apps.apple.com/cn/app/vidhub/id1659622164', channelType: 'appstore', note: 'iPhone / iPad / Mac / Apple TV 通用' },
      { label: '官方网站介绍页', url: 'https://okaapps.com/product/1659622164', channelType: 'official', note: '查看最新更新日志与支持的网盘清单' },
    ],
    faqs: [
      { question: 'VidHub 免费版和 Pro 版主要区别是什么？', answer: '免费版可完整测试局域网 SMB/WebDAV 与基础播放体验；挂载多网盘直连、HDR 高级渲染以及 iCloud 全端进度同步需解锁 Pro（支持买断）。' },
    ],
    changelog: [
      { version: '1.7.42', date: '2026-11-16', highlights: ['优化夸克网盘大文件拖动缓冲速度', '提升剧集多字幕轨道自动记忆准确率'] },
    ],
    alternativeSlugs: ['iina', 'potplayer'],
    featured: true,
    readMinutes: 4,
    recommendCount: 312,
    accentColor: '#1d4ed8',
    iconBadge: 'VH',
  },
  {
    id: 'cn-immersive-translate',
    slug: 'immersive-translate',
    siteTarget: 'cn',
    name: '沉浸式翻译',
    subtitle: 'iOS Safari 与全端双语对照网页、PDF 及视频字幕翻译神器',
    tldr: '沉浸式翻译是一款支持 iOS Safari 扩展与桌面浏览器的双语对照翻译工具，保留原文排版并逐段对照译文，免费版支持微软/谷歌等多引擎与自定义规则。',
    summary:
      '相比整页替换成机翻中文导致排版错乱的传统翻译插件，沉浸式翻译只在段落下方优雅追加译文，并针对 GitHub、Hacker News、arXiv 学术论文与 YouTube 双语字幕做了精细适配。',
    bodyMarkdown: `## 在 iPhone Safari 上也能丝滑读英文长文

很多 iOS 用户不知道 Safari 支持原生扩展，安装**沉浸式翻译**并在「设置 → Safari 浏览器 → 扩展」中开启权限后，点击地址栏左侧拼图图标即可一键双语对照阅读海外技术博客与外刊。

### 实测亮点

- **智能识别主内容区**：自动跳过导航栏、代码块与页脚，只翻译正文段落，阅读代码文档不串行。
- **PDF Pro 双语对照**：科研论文上传或本地打开后直接保留公式与双栏布局生成对照版。
- **多引擎自由切换**：免费内置微软翻译、谷歌翻译，也支持填入自定义 OpenAI/DeepSeek 兼容接口。`,
    platforms: ['ios', 'windows', 'macos', 'android'],
    categorySlug: 'productivity',
    tags: ['iOS Safari扩展', '双语翻译', '科研论文', '效率神器'],
    version: '1.14.8',
    sizeDisplay: 'iOS 34.2 MB / 浏览器扩展 ~4.5 MB',
    osRequirements: 'iOS 15+ (Safari 扩展)、Chrome / Edge / Firefox / Safari 全端',
    license: '免费增值（基础双语翻译永久免费）',
    pricing: 'freemium',
    pricingLabel: '基础引擎免费 · AI 模型可选会员',
    adFree: true,
    adFreeNote: '翻译结果无广告插入，界面克制',
    networkRequirement: '需联网调用翻译接口',
    openSource: false,
    officialUrl: 'https://immersivetranslate.com/zh-Hans/',
    sameAs: ['https://immersivetranslate.com/zh-Hans/'],
    testedEnv: 'iOS 18.3 Safari + Chrome 131 (Win11 / macOS 15) 实测通过',
    verifiedDate: '2026-11-27',
    publishedAt: '2026-10-01',
    updatedAt: '2026-11-27',
    rating: 4.9,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '每天阅读英文文档、GitHub Issues、海外技术博客与 PDF 论文的开发者与学生',
      '需要在 iPhone Safari 移动端流畅看外文新闻的双语读者',
    ],
    skipIf: [
      '需要完全断网的纯离线本地翻译（离线词典建议搭配欧路词典或本地大模型）',
    ],
    downloadChannels: [
      { label: '官方网站全端下载', url: 'https://immersivetranslate.com/zh-Hans/download/', channelType: 'official', note: '含 iOS App Store、Chrome/Edge/Firefox 扩展入口' },
      { label: 'iOS App Store 下载', url: 'https://apps.apple.com/cn/app/id6447957425', channelType: 'appstore', note: '安装后需在 Safari 扩展设置中开启授权' },
    ],
    faqs: [
      { question: '沉浸式翻译不买会员能免费使用吗？', answer: '完全可以。免费版无字数限制地支持微软翻译、谷歌翻译、腾讯交互翻译等基础引擎，并可翻译网页、电子书与基础双语字幕。' },
    ],
    changelog: [
      { version: '1.14.8', date: '2026-11-19', highlights: ['优化 iOS 18 Safari 悬停翻译响应速度', '增强 arXiv 数学公式排版保护'] },
    ],
    alternativeSlugs: ['bob-translate', 'obsidian', 'raycast', 'swiftgram'],
    featured: true,
    readMinutes: 4,
    recommendCount: 389,
    accentColor: '#e11d48',
    iconBadge: 'IT',
    sections: ['software', 'ai', 'extension'],
    browsers: ['chrome', 'edge', 'firefox', 'safari'],
    aiCapabilities: ['双语对照翻译', '多模型聚合'],
  },
  {
    id: 'cn-pure-writer',
    slug: 'pure-writer',
    siteTarget: 'cn',
    name: '纯纯写作 Pure Writer',
    subtitle: '以「绝不丢失」著称的跨平台纯净长文写作编辑器',
    tldr: '纯纯写作是一款主打极致防丢与流畅手感的长文 Markdown 编辑器，支持 iOS、Android 与桌面端，内置时光机历史记录、WebDAV 自动备份与成对符号补全。',
    summary:
      '码字两小时结果 App 闪退清空是写作者最大的噩梦。纯纯写作通过毫秒级实时落盘、本地历史时光机与坚果云 WebDAV 双保险彻底消除丢稿焦虑，同时界面清爽到只剩下文字本身。',
    bodyMarkdown: `## 专为中文长文创作者打磨的细节手感

无论是手机碎片时间写公众号草稿，还是通勤路上构思小说章节，**纯纯写作** 在中文排版与输入法联动上的打磨堪称标杆。

### 核心特色

- **时光机与防丢机制**：每次按键改动都可按时间轴回溯，误删整段文字也能秒级找回。
- **中文写作辅助**：自动段首缩进、中英文自动加空格、成对引号与括号智能补全。
- **WebDAV 私有同步**：直接绑定坚果云或自建 WebDAV，数据掌控在自己手里。`,
    platforms: ['ios', 'android', 'windows'],
    categorySlug: 'reading',
    tags: ['写作编辑器', '防丢稿', 'Markdown', 'iOS写作'],
    version: '24.6.2',
    sizeDisplay: 'iOS 28.4 MB / Android 19.6 MB',
    osRequirements: 'iOS 14+、Android 8.0+、Windows 10/11',
    license: '免费基础版（高级同步与主题可选买断）',
    pricing: 'freemium',
    pricingLabel: '基础写作免费 · 高级版可买断',
    adFree: true,
    adFreeNote: '零广告、无内容社区打扰，纯粹写作空间',
    networkRequirement: '100% 离线写作（开启 WebDAV 云备份时联网）',
    openSource: false,
    officialUrl: 'https://writer.drakeet.com/',
    sameAs: ['https://writer.drakeet.com/'],
    testedEnv: 'iOS 18.3 + Android 15 (小米 15) 实测通过',
    verifiedDate: '2026-11-24',
    publishedAt: '2026-09-22',
    updatedAt: '2026-11-24',
    rating: 4.8,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '经常在手机与电脑间切换写长文、专栏或小说的中文创作者',
      '极度在意字数统计、防丢历史版本与干净无打扰界面的写作者',
    ],
    skipIf: [
      '需要双向链接知识图谱与重度插件生态（个人知识库优先选 Obsidian）',
    ],
    downloadChannels: [
      { label: '纯纯写作官网', url: 'https://writer.drakeet.com/', channelType: 'official', note: '含 iOS / Android / 桌面联动说明' },
      { label: 'App Store 下载', url: 'https://apps.apple.com/cn/app/id1505832826', channelType: 'appstore', note: 'iPhone 与 iPad 原生版' },
    ],
    faqs: [
      { question: '纯纯写作的稿件导出方便吗？', answer: '非常方便，支持一键导出纯文本 TXT、标准 Markdown、长图以及 DOCX 文档，完全无格式锁定。' },
    ],
    changelog: [
      { version: '24.6.2', date: '2026-11-05', highlights: ['优化超长十万字章节滚动帧率', '改进坚果云 WebDAV 冲突合并提示'] },
    ],
    alternativeSlugs: ['drafts', 'goodlinks', 'obsidian', 'legado'],
    featured: false,
    readMinutes: 3,
    recommendCount: 204,
    accentColor: '#334155',
    iconBadge: 'PW',
  },
  {
    id: 'cn-swiftgram',
    slug: 'swiftgram',
    siteTarget: 'cn',
    name: 'Swiftgram',
    subtitle: '开源纯净、去广告、多账号增强的 iOS 即时通讯客户端',
    tldr: 'Swiftgram 是一款基于官方开源代码构建的 iOS 增强客户端，默认屏蔽信息流赞助广告、隐藏动态 Story 栏并支持文件夹与多账号极速切换。',
    summary:
      '原版客户端近年来在频道底部与顶部塞入了越来越多动态故事与赞助推广。Swiftgram 保持 100% 原生 Swift 流畅度，在开源透明的前提下提供了细致入微的净化开关与实用效率功能。',
    bodyMarkdown: `## 让 iPhone 上的高频消息阅读回归清爽

**Swiftgram** 完整同步上游安全更新，同时把高频用户最想要的「隐藏动态栏」「频道免推广」「确认拨打语音防误触」全部做成原生开关。

### 实测亮点

- **零广告与极简界面**：一键关闭底部多余 Tab、隐藏顶部 Stories 动态圆圈，屏幕有效阅读面积提升 20%。
- **消息工具增强**：内置消息转发不带原发送者、快速复制图片文字与长按精准跳转。
- **开源可审计**：基于 GPL-2.0 协议公开发布源码，拒绝来历不明的闭源魔改客户端。`,
    platforms: ['ios'],
    categorySlug: 'productivity',
    tags: ['iOS神器', '开源免费', '无广告', '原生Swift'],
    version: '11.4.2',
    sizeDisplay: 'iOS 92.4 MB',
    osRequirements: 'iOS 13.0 及以上',
    license: 'GPL-2.0 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全开源免费',
    adFree: true,
    adFreeNote: '零第三方广告、支持一键净化动态与推广条',
    networkRequirement: '需联网使用',
    openSource: true,
    officialUrl: 'https://swiftgram.app/',
    githubUrl: 'https://github.com/Swiftgram/Telegram-iOS',
    sameAs: ['https://swiftgram.app/', 'https://github.com/Swiftgram/Telegram-iOS'],
    testedEnv: 'iOS 18.3 (iPhone 16 Pro) 实测通过',
    verifiedDate: '2026-11-26',
    publishedAt: '2026-10-12',
    updatedAt: '2026-11-26',
    rating: 4.8,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '追求原生丝滑手感又希望自定义隐藏冗余功能的 iOS 重度信息流读者',
      '需要同时管理多个账号并按主题分组阅读技术频道的开发者',
    ],
    skipIf: [
      '使用 Android 手机（Android 端同类开源纯净客户端推荐 NekoX 或 Forkgram）',
    ],
    downloadChannels: [
      { label: 'App Store 官方下载', url: 'https://apps.apple.com/app/swiftgram/id6471879502', channelType: 'appstore', note: '官方审核上架，安全自动更新' },
      { label: 'GitHub 开源仓库', url: 'https://github.com/Swiftgram/Telegram-iOS', channelType: 'github', note: '公开源码与构建日志' },
    ],
    faqs: [
      { question: '使用 Swiftgram 安全吗？会读取聊天记录吗？', answer: 'Swiftgram 通过官方 App Store 审核上架且源码公开托管在 GitHub，直接连接官方加密服务器，不经过第三方中转。' },
    ],
    changelog: [
      { version: '11.4.2', date: '2026-11-20', highlights: ['同步上游最新内核', '新增快速隐藏底部输入栏快捷手势'] },
    ],
    alternativeSlugs: ['immersive-translate', 'obsidian'],
    featured: false,
    readMinutes: 3,
    recommendCount: 176,
    accentColor: '#0284c7',
    iconBadge: 'SG',
  },
  {
    id: 'cn-snipaste',
    slug: 'snipaste',
    siteTarget: 'cn',
    name: 'Snipaste',
    subtitle: '截图 + 贴图二合一的桌面视觉效率标杆',
    tldr: 'Snipaste 是一款轻巧无广告的 Windows/macOS 截图标注与桌面贴图工具，按下 F1 像素级选区截图、F3 一键置顶贴图，标准版永久免费。',
    summary:
      '相比系统自带截图工具，Snipaste 真正封神的是「贴图」与「像素级取色」：可以把参考图、报销单、代码片段或接口文档直接悬浮钉在屏幕最顶层，还能滚轮缩放与调透明度。',
    bodyMarkdown: `## 为什么 Snipaste 是装机第一顺位截图工具？

很多用户安装 Snipaste 只是为了替代微信截图，但用过一周后真正离不开的是 **F3 贴图** 与 **自动窗口元素检测**。

### 高频实用技巧

- **像素级精准截选**：按 \`F1\` 启动截图后，悬停自动识别按钮/图标边界，按 \`W/A/S/D\` 可逐像素微调选区。
- **一键贴图置顶（F3）**：不仅能贴截图，剪贴板里的纯文本或 HEX 色值按 \`F3\` 都能直接变成悬浮卡片钉在桌面上。
- **完全离线便携**：Windows 版解压即用，配置文件集中在同目录 \`config.ini\`。`,
    platforms: ['windows', 'macos'],
    categorySlug: 'utilities',
    tags: ['截图贴图', '装机必备', '免费无广告', '绿色便携'],
    version: '2.10.6',
    sizeDisplay: 'Windows 19.8 MB / macOS 26.4 MB',
    osRequirements: 'Windows 7/10/11（64位）、macOS 12+',
    license: '免费闭源软件（专业版按需付费）',
    pricing: 'free',
    pricingLabel: '标准版永久免费 · 零广告',
    adFree: true,
    adFreeNote: '无广告、无后台弹窗、不强制联网',
    networkRequirement: '完全离线运行（仅检查更新时访问网络）',
    openSource: false,
    officialUrl: 'https://zh.snipaste.com/',
    sameAs: ['https://zh.snipaste.com/'],
    testedEnv: 'Windows 11 24H2 + macOS Sequoia 15.3 实测通过',
    verifiedDate: '2026-11-26',
    publishedAt: '2026-08-22',
    updatedAt: '2026-11-26',
    rating: 4.9,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '需要边对照文档/设计稿边写代码或做表格的办公与研发人群',
      '追求极速响应、零广告、绿色免安装的 Windows 重度用户',
    ],
    skipIf: [
      '强依赖开源协议或 Linux 桌面环境（建议改用开源的 Flameshot）',
      '刚需 macOS 免费自带滚动长截图与本地 OCR（macOS 可对比 Shottr）',
    ],
    downloadChannels: [
      { label: '中文官网下载', url: 'https://zh.snipaste.com/download.html', channelType: 'official', note: '提供 Windows 64位免安装压缩包与微软商店版' },
      { label: '夸克网盘分流', url: 'https://pan.quark.cn/s/app-picks-snipaste-demo', channelType: 'quark', note: '国内高速镜像（Win 绿色版 + Mac DMG）', extractCode: 'sn26' },
      { label: '蓝奏云极速直下', url: 'https://app-picks.lanzoum.com/snipaste-demo', channelType: 'lanzou', note: '单压缩包免登录直下', extractCode: 'sp10' },
    ],
    faqs: [
      { question: 'Snipaste 免费版日常够用吗？', answer: '完全够用。免费版包含完整的 F1 截图、标注马赛克、放大镜取色、F3 桌面贴图与透明度调节。' },
    ],
    changelog: [
      { version: '2.10.6', date: '2026-11-10', highlights: ['优化 Windows 11 多屏不同 DPI 缩放比例下的边缘对齐'] },
    ],
    alternativeSlugs: ['sharex', 'shottr', 'flameshot', 'localsend'],
    featured: true,
    readMinutes: 4,
    recommendCount: 396,
    accentColor: '#2563eb',
    iconBadge: 'SN',
  },
  {
    id: 'cn-everything',
    slug: 'everything',
    siteTarget: 'cn',
    name: 'Everything',
    subtitle: '毫秒级 Windows 本地文件实时搜索引擎',
    tldr: 'Everything 是仅 1.8MB 大小的免费 Windows 本地文件秒搜工具，直接读取 NTFS 文件索引，百万级文件键入即出结果，彻底取代卡顿的系统自带搜索。',
    summary:
      'Windows 资源管理器自带搜索动辄转圈几十秒，而 Everything 首次建立 100 万个文件索引仅需 1 秒，内存占用不到 30MB，支持正则与扩展名瞬时筛选。',
    bodyMarkdown: `## 为什么每台 Windows 电脑都该装 Everything？

**Everything** 直接读取 NTFS 卷的主文件表（MFT）与 USN 日志，几乎零硬盘开销即可完成毫秒级检索。

### 进阶检索语法速查

- **按类型过滤**：输入 \`ext:pdf;docx 报价单\`，秒筛所有 PDF 与 Word 报价文档。
- **清理巨型文件**：输入 \`size:>1gb\`，立刻揪出吃掉 C 盘空间的大安装包。
- **按修改时间**：输入 \`dm:today\` 一秒找回今天刚下载却忘了存哪里的文件。`,
    platforms: ['windows'],
    categorySlug: 'utilities',
    tags: ['极速搜索', '装机必备', 'Windows神器', '轻量免费'],
    version: '1.4.1.1026',
    sizeDisplay: 'Windows 1.8 MB（绿色单文件）',
    osRequirements: 'Windows 7 / 10 / 11（支持 x64 与 ARM64）',
    license: '免费闭源软件',
    pricing: 'free',
    pricingLabel: '永久免费 · 零广告',
    adFree: true,
    adFreeNote: '纯绿色工具，零广告、零后台推广',
    networkRequirement: '100% 本地离线运行',
    openSource: false,
    officialUrl: 'https://www.voidtools.com/zh-cn/',
    sameAs: ['https://www.voidtools.com/zh-cn/'],
    testedEnv: 'Windows 11 24H2（NTFS 2TB NVMe，142 万文件实测 < 15ms）',
    verifiedDate: '2026-11-25',
    publishedAt: '2026-08-18',
    updatedAt: '2026-11-25',
    rating: 5.0,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: ['硬盘文件成千上万、经常找不到下载文件或历史文档的 Windows 用户'],
    skipIf: ['需要全文检索 PDF / Word 内部正文（Everything 主打文件名秒搜）'],
    downloadChannels: [
      { label: 'Voidtools 官方网站', url: 'https://www.voidtools.com/zh-cn/downloads/', channelType: 'official', note: '推荐下载 64位标准版或绿色便携版' },
      { label: '蓝奏云极速镜像', url: 'https://app-picks.lanzoum.com/everything-demo', channelType: 'lanzou', note: '仅 1.8MB，免登录秒下', extractCode: 'ev14' },
    ],
    faqs: [
      { question: 'Everything 会占用很多内存吗？', answer: '不会。实测索引 100 万个文件时常驻内存仅约 25~40 MB，闲置 CPU 占用接近 0%。' },
    ],
    changelog: [
      { version: '1.4.1.1026', date: '2026-10-12', highlights: ['增强 Windows 11 24H2 深色模式与高分屏兼容性'] },
    ],
    alternativeSlugs: ['listary', 'powertoys', 'nanazip', 'trafficmonitor'],
    featured: true,
    readMinutes: 3,
    recommendCount: 452,
    accentColor: '#d97706',
    iconBadge: 'EV',
  },
  {
    id: 'cn-nanazip',
    slug: 'nanazip',
    siteTarget: 'cn',
    name: 'NanaZip',
    subtitle: '完美适配 Windows 11 右键菜单的 7-Zip 现代化开源分支',
    tldr: 'NanaZip 是基于经典 7-Zip 深度定制的 MIT 开源解压缩工具，原生集成 Windows 11 新版毛玻璃右键菜单，零广告弹窗且支持 ZSTD 等现代压缩格式。',
    summary:
      '7-Zip 虽然经典纯净，但在 Windows 11 下总是藏在二级「显示更多选项」菜单里且界面停留在 XP 时代。NanaZip 彻底解决了 Win11 右键体验与深色模式适配，同时完整继承 7-Zip 的超高压缩率与绝对纯净。',
    bodyMarkdown: `## 彻底告别流氓解压缩弹窗，Win11 装机首选

国内很多主流免费解压软件暗藏锁首页、弹窗新闻甚至静默安装推广。**NanaZip** 完全开源托管在 GitHub，且直接支持微软商店与 Winget 自动升级。

### 实测升级亮点

- **原生 Win11 一级右键菜单**：解压到当前文件夹、压缩为 7z/ZIP 一键直达，不再点两次鼠标。
- **Mica 云母深色界面**：自动跟随 Windows 11 系统浅色/深色主题。
- **格式支持更广**：额外原生支持 Brotli、Zstandard (zstd) 等开发与现代归档格式。`,
    platforms: ['windows'],
    categorySlug: 'utilities',
    tags: ['开源免费', '解压缩', 'Windows11必备', '7-Zip进化版'],
    version: '5.0.1263',
    sizeDisplay: 'Windows 14.2 MB (MSIX)',
    osRequirements: 'Windows 10 1809+ / Windows 11（推荐）',
    license: 'MIT 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全开源免费',
    adFree: true,
    adFreeNote: '零弹窗、零广告、零捆绑',
    networkRequirement: '100% 本地离线运行',
    openSource: true,
    officialUrl: 'https://github.com/M2Team/NanaZip',
    githubUrl: 'https://github.com/M2Team/NanaZip',
    sameAs: ['https://github.com/M2Team/NanaZip'],
    testedEnv: 'Windows 11 24H2 (x64 & ARM64) 实测通过',
    verifiedDate: '2026-11-25',
    publishedAt: '2026-09-29',
    updatedAt: '2026-11-25',
    rating: 4.9,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '厌恶国内商业解压软件弹窗、希望在 Windows 11 上获得原生一级右键体验的用户',
      '经常处理 \`.7z\`、\`.tar.zst\`、\`.rar\` 与分卷压缩包的研发与办公用户',
    ],
    skipIf: ['仍在使用 Windows 7（旧系统请继续使用原版 7-Zip）'],
    downloadChannels: [
      { label: 'GitHub Releases 官方发布', url: 'https://github.com/M2Team/NanaZip/releases', channelType: 'github', note: '提供 MSIX 安装包，双击即可安装' },
      { label: 'Winget 命令行安装', url: 'https://github.com/M2Team/NanaZip', channelType: 'winget', installCommand: 'winget install M2Team.NanaZip', note: 'Windows 11 终端一行命令直装' },
    ],
    faqs: [
      { question: 'NanaZip 支持解压带密码的 RAR5 和分卷压缩包吗？', answer: '支持。NanaZip 内置完整解压核心，兼容 ZIP、7Z、RAR/RAR5、TAR、GZ、ZST 等几十种常见与冷门格式。' },
    ],
    changelog: [
      { version: '5.0.1263', date: '2026-11-01', highlights: ['同步上游 7-Zip 安全补丁', '进一步缩短右键菜单唤起延迟'] },
    ],
    alternativeSlugs: ['everything', 'trafficmonitor', 'snipaste'],
    featured: false,
    readMinutes: 3,
    recommendCount: 245,
    accentColor: '#0f172a',
    iconBadge: 'NZ',
  },
  {
    id: 'cn-trafficmonitor',
    slug: 'trafficmonitor',
    siteTarget: 'cn',
    name: 'TrafficMonitor',
    subtitle: 'Windows 任务栏网速、CPU 与内存占用极简监控工具',
    tldr: 'TrafficMonitor 是一款开源免费的 Windows 轻量级网速与硬件监控工具，可直接无缝嵌入 Windows 任务栏显示实时上传下载速度、CPU 温度与内存占用。',
    summary:
      '不用为了看网速去装臃肿的「电脑管家」加速球。TrafficMonitor 仅几兆大小，支持高度自定义字体颜色与嵌入任务栏，让你随时掌握后台是否有程序偷跑流量或吃满 CPU。',
    bodyMarkdown: `## 嵌入任务栏的极客级轻量状态监控

**TrafficMonitor** 是一款口碑极佳的国人开源项目，解压后勾选「显示任务栏窗口」即可直接融入 Windows 10/11 底部任务栏，不遮挡任何工作窗口。

### 实用配置建议

- **嵌入任务栏隐藏悬浮窗**：右键主悬浮窗 → 勾选「显示任务栏窗口」，再取消勾选「显示主窗口」，桌面瞬间清爽。
- **自定义监控项**：按需只保留「上传 / 下载 / CPU / 内存」四项，开启硬件监控后还可查看显卡与硬盘温度。`,
    platforms: ['windows'],
    categorySlug: 'utilities',
    tags: ['开源免费', '任务栏网速', '硬件监控', 'Windows神器'],
    version: '1.85.1',
    sizeDisplay: 'Windows 6.4 MB（绿色免安装）',
    osRequirements: 'Windows 10 / Windows 11（64位）',
    license: 'MIT 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全开源免费',
    adFree: true,
    adFreeNote: '纯绿色工具，零广告零弹窗',
    networkRequirement: '100% 本地离线运行',
    openSource: true,
    officialUrl: 'https://github.com/zhongyang219/TrafficMonitor',
    githubUrl: 'https://github.com/zhongyang219/TrafficMonitor',
    sameAs: ['https://github.com/zhongyang219/TrafficMonitor'],
    testedEnv: 'Windows 11 24H2（居左/居中任务栏均实测正常）',
    verifiedDate: '2026-11-23',
    publishedAt: '2026-10-04',
    updatedAt: '2026-11-23',
    rating: 4.7,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: ['想在任务栏实时查看网速、CPU 与内存，但拒绝安装商业管家软件的 Windows 用户'],
    skipIf: ['使用 macOS（macOS 端开源平替推荐使用 Stats）'],
    downloadChannels: [
      { label: 'GitHub Releases 绿色版', url: 'https://github.com/zhongyang219/TrafficMonitor/releases', channelType: 'github', note: '标准版看网速/CPU/内存；Lite 版更轻巧' },
      { label: '蓝奏云极速直下', url: 'https://app-picks.lanzoum.com/trafficmonitor-demo', channelType: 'lanzou', note: '6.4MB 绿色解压即用', extractCode: 'tm85' },
    ],
    faqs: [
      { question: 'Windows 11 居中任务栏会遮挡 TrafficMonitor 吗？', answer: '不会。在「任务栏窗口设置」中开启「任务栏居中适配」并微调显示位置（靠左或靠右），即可与 Win11 任务栏图标完美共存。' },
    ],
    changelog: [
      { version: '1.85.1', date: '2026-10-18', highlights: ['修复 Windows 11 24H2 任务栏自动隐藏状态下的刷新闪烁问题'] },
    ],
    alternativeSlugs: ['stats-macos', 'powertoys', 'everything', 'nanazip'],
    featured: false,
    readMinutes: 3,
    recommendCount: 198,
    accentColor: '#059669',
    iconBadge: 'TM',
  },
  {
    id: 'cn-potplayer',
    slug: 'potplayer',
    siteTarget: 'cn',
    name: 'PotPlayer',
    subtitle: 'Windows 平台口碑封神的万能本地高清视频播放器',
    tldr: 'PotPlayer 是 Windows 端性能强悍、解码全面的免费本地视频播放器，原生支持 4K HDR 硬解、双语外挂字幕与超分辨率滤镜，官方纯净版无弹窗。',
    summary:
      '无论是几十 GB 的蓝光原盘 MKV、高码率 HEVC/AV1 视频，还是冷门特效字幕 ASS 文件，PotPlayer 都能开箱流畅播放，并支持高度自定义的快捷键与逐帧步进。',
    bodyMarkdown: `## Windows 本地看片与课程学习的终极播放器

**PotPlayer** 启动秒开，低配笔记本也能靠硬件解码流畅播放 4K 60fps 视频。

### 必开实用设置

- **开启 D3D11 硬件解码**：按 \`F5\` 进入滤镜设置，勾选内置视频解码器的 D3D11 硬件加速，显著降低 CPU 占用。
- **纯净防弹窗建议**：请务必从官方地址下载原版安装包，切勿通过第三方「高速下载器」获取魔改捆绑包。`,
    platforms: ['windows'],
    categorySlug: 'media',
    tags: ['本地播放器', '4K硬解', 'Windows必备', '字幕神器'],
    version: '250924 (1.7.22619)',
    sizeDisplay: 'Windows 36.5 MB（64位官方版）',
    osRequirements: 'Windows 8.1 / 10 / 11（64位推荐）',
    license: '免费闭源软件（个人免费）',
    pricing: 'free',
    pricingLabel: '个人免费使用',
    adFree: true,
    adFreeNote: '中文系统环境官方原版纯净无弹窗',
    networkRequirement: '本地播放完全离线',
    openSource: false,
    officialUrl: 'https://potplayer.daum.net/',
    sameAs: ['https://potplayer.daum.net/'],
    testedEnv: 'Windows 11 24H2 + RTX 4060 / Intel Xe 核显 4K HDR 实测通过',
    verifiedDate: '2026-11-24',
    publishedAt: '2026-09-05',
    updatedAt: '2026-11-24',
    rating: 4.8,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: ['收藏本地蓝光电影、剧集或高清课程视频的 Windows 用户'],
    skipIf: ['使用 macOS（macOS 端体验最好的是开源免费的 IINA）'],
    downloadChannels: [
      { label: 'PotPlayer 官方网站（64位）', url: 'https://potplayer.daum.net/', channelType: 'official', note: '唯一官方源，远离第三方捆绑下载器' },
      { label: '夸克网盘纯净原版镜像', url: 'https://pan.quark.cn/s/app-picks-potplayer-demo', channelType: 'quark', note: '附带 Kakao 官方数字签名校验', extractCode: 'pp26' },
    ],
    video: {
      title: 'PotPlayer 保姆级画质调优：D3D11 硬解、杜比视界与双语字幕 4 分钟配置',
      description: '手把手教你避开第三方捆绑包，配置 PotPlayer 硬件解码、无边框极简皮肤与外挂字幕自动加载。',
      provider: 'bilibili',
      videoId: 'BV1PotPlayerDemo02',
      embedUrl: 'https://player.bilibili.com/player.html?bvid=BV1PotPlayerDemo02&high_quality=1&danmaku=0',
      watchUrl: 'https://www.bilibili.com/video/BV1PotPlayerDemo02',
      durationIso: 'PT4M18S',
      durationDisplay: '04:18',
      uploadDate: '2026-11-12',
      thumbnailUrl: '/images/video-poster-potplayer.svg',
      posterAlt: 'PotPlayer 画质与硬解设置视频教程封面',
      chapters: [
        { name: '辨别官方数字签名，避开流氓捆绑包', startOffset: 0, endOffset: 62, summary: '演示如何检查安装包 Kakao 数字签名。' },
        { name: '开启 D3D11 硬件解码与 HDR 映射', startOffset: 62, endOffset: 160, summary: '在普通 SDR 屏幕上正确还原 4K HDR 电影色彩。' },
        { name: '配置快捷键与无边框极简播放体验', startOffset: 160, endOffset: 258, summary: '设置自动隐藏控制栏与方向键 5 秒快进。' },
      ],
    },
    faqs: [
      { question: '播放 4K HDR 视频画面发灰怎么办？', answer: '右键画面 → 视频 → 视频渲染器选择「内置 Direct3D 11 视频渲染器」，并勾选 HDR 自动色彩映射即可恢复正常对比度。' },
    ],
    changelog: [
      { version: '250924', date: '2026-09-24', highlights: ['增强 AV1 10-bit 硬件解码兼容性'] },
    ],
    alternativeSlugs: ['iina', 'vidhub'],
    featured: true,
    readMinutes: 4,
    recommendCount: 344,
    accentColor: '#ca8a04',
    iconBadge: 'PP',
  },
  {
    id: 'cn-pearcleaner',
    slug: 'pearcleaner',
    siteTarget: 'cn',
    name: 'Pearcleaner',
    subtitle: '开源免费、轻巧彻底的 macOS 软件残留卸载神器',
    tldr: 'Pearcleaner 是一款 Apache-2.0 开源免费的 macOS 应用卸载清理工具，仅 8.6MB 体积，可一键扫描并彻底删除拖入废纸篓后残留的缓存、偏好设置与后台守护进程。',
    summary:
      'macOS 直接把 App 拖进废纸篓会在 ~/Library 留下大量残留。Pearcleaner 是老牌免费工具 AppCleaner 的现代化开源进化版，原生 SwiftUI 打造，支持废纸篓自动哨兵监听与孤儿残留扫描。',
    bodyMarkdown: `## 告别付费卸载套件，8MB 开源解决 Mac 残留清理

单论**应用彻底卸载**，开源的 **Pearcleaner** 已经足够强大且零推销弹窗。

### 实测亮点功能

- **废纸篓监听（Sentinel）**：开启后台哨兵后，把应用拖进废纸篓立即弹窗列出全部关联缓存。
- **孤儿文件扫描**：把过去手动删掉的软件留在 \`~/Library/Application Support\` 里的陈年垃圾一并扫净。
- **Homebrew Cask 联动**：自动识别通过 \`brew\` 安装的应用并同步清理。`,
    platforms: ['macos'],
    categorySlug: 'utilities',
    tags: ['macOS必备', '开源免费', '软件卸载', 'AppCleaner平替'],
    version: '4.3.2',
    sizeDisplay: 'macOS 8.6 MB（Universal 通用版）',
    osRequirements: 'macOS 13 Ventura 及以上（Apple Silicon & Intel）',
    license: 'Apache-2.0 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全免费 · 开源无内购',
    adFree: true,
    adFreeNote: '零广告、无付费弹窗、纯原生 SwiftUI',
    networkRequirement: '纯本地离线运行',
    openSource: true,
    officialUrl: 'https://itsalin.com/appInfo/?id=pearcleaner',
    githubUrl: 'https://github.com/alienator88/Pearcleaner',
    sameAs: ['https://itsalin.com/appInfo/?id=pearcleaner', 'https://github.com/alienator88/Pearcleaner'],
    testedEnv: 'macOS Sequoia 15.3 (Apple M3 Pro) 实测通过',
    verifiedDate: '2026-11-27',
    publishedAt: '2026-09-15',
    updatedAt: '2026-11-27',
    rating: 4.8,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: ['不想为卸载软件支付年费的 macOS 用户'],
    skipIf: ['使用 macOS 12 Monterey 或更老系统（旧系统请用 AppCleaner）'],
    downloadChannels: [
      { label: 'GitHub Releases 官方下载', url: 'https://github.com/alienator88/Pearcleaner/releases', channelType: 'github', note: 'Universal 通用 DMG' },
      { label: 'Homebrew 命令行安装', url: 'https://formulae.brew.sh/cask/pearcleaner', channelType: 'homebrew', installCommand: 'brew install --cask pearcleaner', note: '终端一行命令安装升级' },
      { label: '夸克网盘高速分流', url: 'https://pan.quark.cn/s/app-picks-pearcleaner-demo', channelType: 'quark', note: '国内高速 DMG 镜像', extractCode: 'pc43' },
    ],
    faqs: [
      { question: 'Pearcleaner 清理孤儿残留文件会误删系统文件吗？', answer: '不会。默认只扫描用户与应用目录第三方残留，且删除动作先移入「废纸篓」，误选可随时一键还原。' },
    ],
    changelog: [
      { version: '4.3.2', date: '2026-11-15', highlights: ['新增 Lipo 通用架构瘦身，一键释放多架构冗余磁盘空间'] },
    ],
    alternativeSlugs: ['bcuninstaller', 'stats-macos', 'rectangle', 'shottr'],
    featured: true,
    readMinutes: 3,
    recommendCount: 287,
    accentColor: '#16a34a',
    iconBadge: 'PC',
  },
  {
    id: 'cn-iina',
    slug: 'iina',
    siteTarget: 'cn',
    name: 'IINA',
    subtitle: '专为 macOS 设计的现代开源全能视频播放器',
    tldr: 'IINA 是 macOS 平台基于 mpv 打造的 GPL-3.0 开源免费视频播放器，原生支持毛玻璃深色模式、触控板手势、画中画与在线字幕搜索，被称为 Mac 版 PotPlayer。',
    summary:
      '系统自带 QuickTime 播放器连 MKV 都不支持，而 VLC 界面又与 Mac 格格不入。IINA 用纯正 macOS 原生界面包裹了强大的 mpv 解码内核，几乎能流畅播放任何音视频格式。',
    bodyMarkdown: `## macOS 看本地高清视频的不二之选

**IINA** 在苹果用户中的地位等同于 Windows 上的 PotPlayer：启动快、画质好、触控板双指捏合缩放和画中画体验丝滑无比。

### 必知实用功能

- **无边框悬浮画中画**：边写代码边看技术课程视频时，把 IINA 切换为原生 PiP 小窗置顶。
- **自动匹配外挂字幕**：支持按片名一键搜索加载中英双语字幕并自定义字体阴影。
- **插件系统**：支持安装在线流媒体解析与弹幕插件。`,
    platforms: ['macos'],
    categorySlug: 'media',
    tags: ['macOS必备', '开源免费', '视频播放器', 'mpv内核'],
    version: '1.3.5',
    sizeDisplay: 'macOS 54.8 MB（Universal）',
    osRequirements: 'macOS 11 Big Sur 及以上',
    license: 'GPL-3.0 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全开源免费',
    adFree: true,
    adFreeNote: '零广告、无内购、纯开源社区维护',
    networkRequirement: '本地播放完全离线',
    openSource: true,
    officialUrl: 'https://iina.io/',
    githubUrl: 'https://github.com/iina/iina',
    sameAs: ['https://iina.io/', 'https://github.com/iina/iina'],
    testedEnv: 'macOS Sequoia 15.3 (Apple M3 Pro) 4K HDR 实测通过',
    verifiedDate: '2026-11-26',
    publishedAt: '2026-09-18',
    updatedAt: '2026-11-26',
    rating: 4.9,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: ['寻找高颜值、零广告、原生手势支持的 macOS 本地视频播放器用户'],
    skipIf: ['需要把阿里云盘/夸克网盘影片自动刮削成剧集海报墙（网盘海报墙可选 VidHub）'],
    downloadChannels: [
      { label: 'IINA 官方网站', url: 'https://iina.io/', channelType: 'official', note: '官方签名 DMG 安装包' },
      { label: 'Homebrew 安装', url: 'https://formulae.brew.sh/cask/iina', channelType: 'homebrew', installCommand: 'brew install --cask iina', note: '终端一行命令安装' },
      { label: 'GitHub Releases', url: 'https://github.com/iina/iina/releases', channelType: 'github', note: '历史版本与校验文件' },
    ],
    faqs: [
      { question: 'IINA 能直接播放蓝光原盘 MKV 和 FLAC 无损音乐吗？', answer: '可以。依托底层 mpv/FFmpeg 引擎，几乎支持市面上所有封装格式与无损音频编码。' },
    ],
    changelog: [
      { version: '1.3.5', date: '2026-10-22', highlights: ['全面适配 macOS Sequoia 15 窗口管理与 HDR 输出'] },
    ],
    alternativeSlugs: ['vidhub', 'potplayer'],
    featured: true,
    readMinutes: 3,
    recommendCount: 331,
    accentColor: '#4f46e5',
    iconBadge: 'II',
  },
  {
    id: 'cn-rectangle',
    slug: 'rectangle',
    siteTarget: 'cn',
    name: 'Rectangle',
    subtitle: '开源免费、极简稳健的 macOS 窗口分屏快捷键神器',
    tldr: 'Rectangle 是一款 MIT 开源免费的 macOS 窗口分屏工具，支持键盘快捷键与拖拽贴边一键实现左半屏、右半屏、三分屏与居中放大，零内存负担。',
    summary:
      '即使 macOS Sequoia 加入了基础窗口贴边，Rectangle 在自定义快捷键、三分屏、多显示器跨屏瞬移以及零延迟手感上依然大幅领先，且完全开源免费。',
    bodyMarkdown: `## 一秒搞定 Mac 多窗口左右对照排版

从 Windows 转到 macOS 的用户最不习惯的就是窗口贴边与全屏逻辑。**Rectangle** 安装后常驻菜单栏，内存占用不到 30MB，让你像肌肉记忆一样用快捷键排布每个应用窗口。

### 推荐高频快捷键

- \`⌃ + ⌥ + ← / →\`：一键左半屏 / 右半屏
- \`⌃ + ⌥ + Enter\`：最大化填满屏幕（不进入独立全屏桌面空间）
- \`⌃ + ⌥ + D / F / G\`：超宽带鱼屏完美三分屏`,
    platforms: ['macos'],
    categorySlug: 'utilities',
    tags: ['macOS必备', '开源免费', '窗口分屏', 'Magnet平替'],
    version: '0.84',
    sizeDisplay: 'macOS 12.1 MB',
    osRequirements: 'macOS 11 及以上',
    license: 'MIT 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全开源免费',
    adFree: true,
    adFreeNote: '零广告、极简菜单栏工具',
    networkRequirement: '100% 本地离线运行',
    openSource: true,
    officialUrl: 'https://rectangleapp.com/',
    githubUrl: 'https://github.com/rxhanson/Rectangle',
    sameAs: ['https://rectangleapp.com/', 'https://github.com/rxhanson/Rectangle'],
    testedEnv: 'macOS Sequoia 15.3 双 4K 显示器实测通过',
    verifiedDate: '2026-11-24',
    publishedAt: '2026-09-25',
    updatedAt: '2026-11-24',
    rating: 4.8,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: ['使用外接大屏/带鱼屏、需要高频切换多窗口分屏排版的 macOS 用户'],
    skipIf: ['已经深度使用 Raycast 内置窗口管理功能（避免快捷键重复冲突）'],
    downloadChannels: [
      { label: 'Rectangle 官方网站', url: 'https://rectangleapp.com/', channelType: 'official', note: '免费开源版直接下载 DMG' },
      { label: 'Homebrew 安装', url: 'https://formulae.brew.sh/cask/rectangle', channelType: 'homebrew', installCommand: 'brew install --cask rectangle', note: '一键安装' },
    ],
    faqs: [
      { question: 'Rectangle 免费版和付费 Magnet 有区别吗？', answer: '日常分屏功能 Rectangle 免费开源版甚至比 Magnet 更丰富，还支持三分屏与自定义快捷键导出。' },
    ],
    changelog: [
      { version: '0.84', date: '2026-11-04', highlights: ['优化 macOS 15 原生贴边冲突提示'] },
    ],
    alternativeSlugs: ['pearcleaner', 'raycast', 'shottr'],
    featured: false,
    readMinutes: 3,
    recommendCount: 229,
    accentColor: '#0d9488',
    iconBadge: 'RT',
  },
  {
    id: 'cn-shottr',
    slug: 'shottr',
    siteTarget: 'cn',
    name: 'Shottr',
    subtitle: '极速原生、自带滚动长图与本地 OCR 的 macOS 截图神器',
    tldr: 'Shottr 是一款仅 3.8MB 的 Apple Silicon 原生 macOS 截图工具，内置像素标尺、滚动长截图、隐私打码抹除与毫秒级离线 OCR 文字识别，个人基础版免费。',
    summary:
      '如果说 CleanShot X 是 macOS 截图界的豪华头等舱，那么仅 3.8MB 体积、响应速度快到像原生系统功能的 Shottr 就是性价比无敌的轻量王者，连滚动长网页截图和本地 OCR 识别都直接免费开放。',
    bodyMarkdown: `## 3.8MB 装下滚动长图、像素测量与离线 OCR

**Shottr** 用原生 Swift 编写，在 M 系列芯片上截图响应耗时仅约 **17 毫秒**。写产品评审、量 UI 像素间距或从图片里一键抠文字时极其顺手。

### 实测亮点

- **免费滚动长截图**：框选网页或聊天记录区域即可自动滚屏拼接长图。
- **苹果 Vision 本地 OCR**：完全离线识别中英文图片文字与二维码，毫秒复制进剪贴板。
- **物体擦除与模糊打码**：框选敏感订单号一键智能消除或毛玻璃遮盖。`,
    platforms: ['macos'],
    categorySlug: 'utilities',
    tags: ['macOS截图', '滚动长图', '本地OCR', 'CleanShot平替'],
    version: '1.8.0',
    sizeDisplay: 'macOS 3.8 MB',
    osRequirements: 'macOS 12 Monterey 及以上',
    license: '免费个人版（商业或进阶功能可一次性买断）',
    pricing: 'freemium',
    pricingLabel: '个人免费 · 无订阅制',
    adFree: true,
    adFreeNote: '零广告、极度克制',
    networkRequirement: '100% 本地离线运行（OCR 依托系统 Vision 引擎）',
    openSource: false,
    officialUrl: 'https://shottr.cc/',
    sameAs: ['https://shottr.cc/'],
    testedEnv: 'macOS Sequoia 15.3 (Apple M3 Pro) 实测通过',
    verifiedDate: '2026-11-26',
    publishedAt: '2026-10-06',
    updatedAt: '2026-11-26',
    rating: 4.9,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: ['需要免费滚动长截图、离线 OCR 取字与像素测量的 Mac 设计师与开发者'],
    skipIf: ['需要同时录制带系统音频的演示视频（录屏推荐 OBS 或 CleanShot X）'],
    downloadChannels: [
      { label: 'Shottr 官方网站', url: 'https://shottr.cc/', channelType: 'official', note: '仅 3.8MB 原生 DMG' },
      { label: 'Homebrew 安装', url: 'https://formulae.brew.sh/cask/shottr', channelType: 'homebrew', installCommand: 'brew install --cask shottr', note: '终端快捷安装' },
    ],
    faqs: [
      { question: 'Shottr 的中文 OCR 识别准确率高吗？', answer: 'Shottr 直接调用 macOS 内置 Apple Vision 神经网络引擎，中英文混排截图识别准确度极高且全程不上传云端。' },
    ],
    changelog: [
      { version: '1.8.0', date: '2026-11-12', highlights: ['新增圆角渐变背景一键美化导出', '改进滚动截图在 Electron 应用中的拼接稳定性'] },
    ],
    alternativeSlugs: ['snipaste', 'flameshot', 'pearcleaner'],
    featured: true,
    readMinutes: 3,
    recommendCount: 318,
    accentColor: '#7c2d12',
    iconBadge: 'ST',
  },
  {
    id: 'cn-raycast',
    slug: 'raycast',
    siteTarget: 'cn',
    name: 'Raycast',
    subtitle: '以一敌五的键盘启动器、剪贴板历史与效率工作台',
    tldr: 'Raycast 是一款支持 macOS 与 Windows 的极速键盘启动器，免费内置剪贴板历史、文本片段、窗口分屏与超过 1500 款社区扩展，彻底取代系统自带搜索。',
    summary:
      '与其在菜单栏塞满五个互不联通的小工具，不如用一个响应延迟低于 50ms 的 Raycast 统一搞定应用启动、剪贴板搜索、常用语片段、汇率换算与 GitHub / 翻译扩展。',
    bodyMarkdown: `## 键盘党效率倍增的统一命令面板

按 \`⌥ + Space\` 呼出 **Raycast**，不用碰鼠标即可搜剪贴板三天前复制过的链接、把当前窗口贴到左半屏，或者直接查单词、杀掉占用的本地端口。

### 免费版已足够强大的核心能力

- **无限剪贴板历史**：支持按关键词和图片类型瞬间回溯历史复制内容。
- **社区扩展商店**：超 1500 款 React/TypeScript 开源扩展一键即装，涵盖翻译、颜色转换、GitHub 与 Notion。`,
    platforms: ['macos', 'windows'],
    categorySlug: 'productivity',
    tags: ['键盘启动器', '剪贴板管理', 'Spotlight平替', '效率工作台'],
    version: '1.92.0',
    sizeDisplay: 'macOS 44.0 MB / Windows 51.2 MB',
    osRequirements: 'macOS 13+ 或 Windows 11',
    license: '免费个人版（Pro 云同步与 AI 可选订阅）',
    pricing: 'freemium',
    pricingLabel: '核心功能永久免费',
    adFree: true,
    adFreeNote: '零第三方广告，界面工业设计极佳',
    networkRequirement: '核心功能离线可用；下载扩展需联网',
    openSource: false,
    officialUrl: 'https://www.raycast.com/',
    githubUrl: 'https://github.com/raycast/extensions',
    sameAs: ['https://www.raycast.com/', 'https://github.com/raycast/extensions'],
    testedEnv: 'macOS 15.3 + Windows 11 24H2 实测通过',
    verifiedDate: '2026-11-26',
    publishedAt: '2026-10-02',
    updatedAt: '2026-11-26',
    rating: 4.8,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: ['偏爱键盘流操作、希望用一个工具整合剪贴板/分屏/片段的研发与产品人员'],
    skipIf: ['坚持核心主程序必须 100% 开源（Linux/跨平台开源启动器可关注 Albert/Ulauncher）'],
    downloadChannels: [
      { label: 'Raycast 官方网站', url: 'https://www.raycast.com/', channelType: 'official', note: 'macOS 与 Windows 原生客户端' },
      { label: 'Homebrew 安装 (macOS)', url: 'https://formulae.brew.sh/cask/raycast', channelType: 'homebrew', installCommand: 'brew install --cask raycast', note: 'Mac 一键安装' },
      { label: 'Winget 安装 (Windows)', url: 'https://www.raycast.com/windows', channelType: 'winget', installCommand: 'winget install Raycast.Raycast', note: 'Windows 一键安装' },
    ],
    faqs: [
      { question: '不买 Raycast Pro 付费订阅会影响日常使用吗？', answer: '完全不影响。应用搜索、剪贴板历史、文本片段、窗口管理与全部 1500+ 社区扩展均为免费开放。' },
    ],
    changelog: [
      { version: '1.92.0', date: '2026-11-19', highlights: ['完善 Windows 11 原生窗口分屏快捷键', '降低后台扩展闲置内存占用'] },
    ],
    alternativeSlugs: ['maccy', 'listary', 'powertoys', 'rectangle'],
    featured: true,
    readMinutes: 4,
    recommendCount: 365,
    accentColor: '#e11d48',
    iconBadge: 'RC',
    sections: ['software', 'ai'],
    aiCapabilities: ['内置 AI 快捷指令'],
    wingetId: 'Raycast.Raycast',
    brewCask: 'raycast',
  },
  {
    id: 'cn-legado',
    slug: 'legado',
    siteTarget: 'cn',
    name: '阅读 Legado',
    subtitle: 'Android 端开源纯净、高度可定制的电子书阅读神器',
    tldr: '阅读（Legado）是一款基于 GPL-3.0 开源免费的 Android 阅读器，支持本地 EPUB/TXT 精排与自定义规则，零广告、无弹窗且深度适配墨水屏电纸书。',
    summary:
      '厌倦了商业阅读 App 满屏开屏广告与章末弹窗？开源项目阅读 Legado 只提供极致干净的排版引擎、本地书架与 TTS 朗读框架，把字体、行距与阅读控制权彻底交还给读者。',
    bodyMarkdown: `## 安卓端开源阅读器的天花板

**阅读（Legado）** 坚持「软件本身不内置任何盗版或商业内容」，既能作为出版级本地 EPUB/TXT 电子书阅读器，也支持通过 WebDAV 在多台安卓手机与墨水屏电纸书间同步进度。

### 核心阅读优势

- **出版级自定义排版**：自由导入思源宋体、霞鹜文楷等本地字体，精细微调行距与页边距。
- **墨水屏专属优化**：开启电子墨水屏模式后自动关闭动画、强化黑白对比度，文石/掌阅电纸书体验极佳。`,
    platforms: ['android'],
    categorySlug: 'reading',
    tags: ['Android必备', '开源免费', '电子书阅读', '墨水屏神器'],
    version: '3.25.10',
    sizeDisplay: 'Android 18.9 MB（APK）',
    osRequirements: 'Android 7.0 及以上（兼容墨水屏设备）',
    license: 'GPL-3.0 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全开源免费',
    adFree: true,
    adFreeNote: '零开屏广告、零章末广告、无商业推送',
    networkRequirement: '本地 EPUB/TXT 阅读完全离线',
    openSource: true,
    officialUrl: 'https://github.com/gedoor/legado',
    githubUrl: 'https://github.com/gedoor/legado',
    sameAs: ['https://github.com/gedoor/legado'],
    testedEnv: 'Android 15（小米 15）+ 文石 Leaf3 墨水屏实测通过',
    verifiedDate: '2026-11-21',
    publishedAt: '2026-09-18',
    updatedAt: '2026-11-21',
    rating: 4.8,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: ['拥有大量本地 EPUB/TXT 电子书或使用安卓开放系统墨水屏的读者'],
    skipIf: ['使用 iPhone（Legado 仅支持 Android）'],
    downloadChannels: [
      { label: 'GitHub Releases 官方构建', url: 'https://github.com/gedoor/legado/releases', channelType: 'github', note: '下载 app-release 稳定版 APK' },
      { label: '蓝奏云纯净 APK 分流', url: 'https://app-picks.lanzoum.com/legado-demo', channelType: 'lanzou', note: '原版签名一致，手机直下', extractCode: 'lg32' },
    ],
    faqs: [
      { question: '为什么刚打开阅读 Legado 时书架是空的？', answer: '作为合规开源阅读器，默认不内置任何内容源。点击右上角「添加本地」即可导入手机里的 EPUB/TXT 电子书。' },
    ],
    changelog: [
      { version: '3.25.10', date: '2026-10-28', highlights: ['优化大体积 EPUB 插图内存释放', '改进 Android 15 边缘手势防误触'] },
    ],
    alternativeSlugs: ['pure-writer'],
    featured: false,
    readMinutes: 3,
    recommendCount: 274,
    accentColor: '#dc2626',
    iconBadge: 'LG',
  },
  {
    id: 'cn-aves',
    slug: 'aves',
    siteTarget: 'cn',
    name: 'Aves 图库',
    subtitle: '开源免费、极速支持 EXIF 地图轨迹与 RAW/动图的安卓相册神器',
    tldr: 'Aves 是一款 GPL-3.0 开源免费的 Android 本地相册与元数据管理软件，原生支持动态照片、RAW、SVG、地理轨迹地图浏览与 EXIF 批量检索，零广告零云端上传。',
    summary:
      '很多安卓手机自带相册越来越臃肿、强推云空间付费甚至缺少精细的拍摄参数检索。Aves 图库以极快加载速度与专业级元数据支持，成为开源社区公认的最强安卓本地图库。',
    bodyMarkdown: `## 把安卓相册的纯净度与检索力拉满

如果你习惯用手机或微单导出的照片整理旅行回忆，**Aves** 内置的离线世界地图视角能把所有带 GPS 信息的照片铺在地图上，瞬间按国家、城市和相机镜头型号过滤。

### 实测亮点

- **全格式通吃**：除了 JPG/PNG/HEIF，还原生流畅预览 Motion Photo 实况图、360° 全景图、RAW (DNG) 与 SVG。
- **极客级标签与 EXIF 检索**：一键按光圈、ISO、拍摄设备或自定义 XMP 标签秒级筛选。`,
    platforms: ['android'],
    categorySlug: 'media',
    tags: ['Android必备', '开源免费', '本地相册', 'EXIF地图'],
    version: '1.11.12',
    sizeDisplay: 'Android 26.8 MB（APK）',
    osRequirements: 'Android 6.0 及以上',
    license: 'GPL-3.0 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全开源免费',
    adFree: true,
    adFreeNote: '零广告、无云空间推销、无后台联网追踪',
    networkRequirement: '纯本地离线浏览（仅加载地图底图时按需联网）',
    openSource: true,
    officialUrl: 'https://github.com/deckerst/aves',
    githubUrl: 'https://github.com/deckerst/aves',
    sameAs: ['https://github.com/deckerst/aves'],
    testedEnv: 'Android 15 (小米 15，18,000 张本地照片实测流畅)',
    verifiedDate: '2026-11-24',
    publishedAt: '2026-10-10',
    updatedAt: '2026-11-24',
    rating: 4.8,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: ['厌倦系统相册广告与云盘推销、注重照片 EXIF 元数据与隐私的安卓摄影爱好者'],
    skipIf: ['需要 AI 云端人脸聚类与跨手机自动备份（云相册备份可自建 Immich）'],
    downloadChannels: [
      { label: 'GitHub Releases 官方 APK', url: 'https://github.com/deckerst/aves/releases', channelType: 'github', note: '推荐下载 aves-libre-release 纯净离线版' },
      { label: 'F-Droid 开源商店', url: 'https://f-droid.org/packages/deckers.thibault.aves.libre/', channelType: 'fdroid', note: '开源社区自动构建验证' },
    ],
    faqs: [
      { question: 'Aves 的 Google Play 版和 Libre 版有什么区别？', answer: 'Libre 版完全移除了 Google 地图依赖，改用 OpenStreetMap 离线/开源地图，在国内无 GMS 环境下也能直接浏览照片地图轨迹。' },
    ],
    changelog: [
      { version: '1.11.12', date: '2026-11-08', highlights: ['优化 Android 15 Ultra HDR 照片亮度渲染', '提升万张级相册冷启动索引速度'] },
    ],
    alternativeSlugs: ['seal', 'legado'],
    featured: false,
    readMinutes: 3,
    recommendCount: 215,
    accentColor: '#0369a1',
    iconBadge: 'AV',
  },
  {
    id: 'cn-seal',
    slug: 'seal',
    siteTarget: 'cn',
    name: 'Seal 音视频下载器',
    subtitle: '基于 yt-dlp 的高颜值 Material You 开源安卓视频保存工具',
    tldr: 'Seal 是一款基于 GPL-3.0 开源免费的 Android 音视频下载工具，内置强大 yt-dlp 内核并采用精致 Material You 界面，一键保存 B 站/公开视频、提取音频与内嵌字幕。',
    summary:
      '想离线保存公开教学视频、播客音频或剪辑参考素材，却不想被满屏弹窗的「在线解析网站」折磨？Seal 把命令行王者 yt-dlp 封装成单手可操作的原生安卓应用，完全开源无广告。',
    bodyMarkdown: `## 把命令行神器 yt-dlp 装进精致安卓 App

**Seal** 在设计上严守 Google Material Design 3 规范，支持动态莫奈取色。复制任意公开视频链接打开 Seal，即可自由选择清晰度、仅提取 MP3/M4A 音频或连带字幕封面一并保存。

### 实测亮点

- **一键切换音频提取**：把 1 小时公开课或播客视频直接转为轻量音频，通勤路上离线收听。
- **内核在线自更新**：无需重装 App，设置页一键拉取最新版 yt-dlp 规则保持高解析成功率。`,
    platforms: ['android'],
    categorySlug: 'utilities',
    tags: ['Android神器', '开源免费', 'yt-dlp', 'Material You'],
    version: '1.13.1',
    sizeDisplay: 'Android 42.6 MB（arm64 APK）',
    osRequirements: 'Android 8.0 及以上',
    license: 'GPL-3.0 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全开源免费',
    adFree: true,
    adFreeNote: '零广告、无会员限速、纯开源工具',
    networkRequirement: '下载公开媒体时需联网',
    openSource: true,
    officialUrl: 'https://github.com/JunkFood02/Seal',
    githubUrl: 'https://github.com/JunkFood02/Seal',
    sameAs: ['https://github.com/JunkFood02/Seal'],
    testedEnv: 'Android 15 (arm64-v8a) 实测通过',
    verifiedDate: '2026-11-23',
    publishedAt: '2026-10-14',
    updatedAt: '2026-11-23',
    rating: 4.9,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: ['需要离线缓存公开技术课程、播客音频与参考视频的安卓用户'],
    skipIf: ['使用 iPhone（iOS 受系统限制无法原生运行完整 yt-dlp 二进制）'],
    downloadChannels: [
      { label: 'GitHub Releases 官方 APK', url: 'https://github.com/JunkFood02/Seal/releases', channelType: 'github', note: '现代手机优先选择 arm64-v8a 版本' },
      { label: 'F-Droid 开源商店', url: 'https://f-droid.org/packages/com.junkfood.seal/', channelType: 'fdroid', note: '纯净开源分发渠道' },
    ],
    faqs: [
      { question: 'Seal 支持自定义 yt-dlp 命令参数吗？', answer: '支持。在「自定义命令模板」中可以直接编写标准 yt-dlp 参数，满足高级用户批量下载播放列表的需求。' },
    ],
    changelog: [
      { version: '1.13.1', date: '2026-11-09', highlights: ['升级内置 yt-dlp 与 FFmpeg 版本', '改进大文件下载通知栏进度条显示'] },
    ],
    alternativeSlugs: ['obtainium', 'breezy-weather', 'localsend', 'aves'],
    featured: false,
    readMinutes: 3,
    recommendCount: 263,
    accentColor: '#9333ea',
    iconBadge: 'SL',
  },
  {
    id: 'cn-kde-connect',
    slug: 'kde-connect',
    siteTarget: 'cn',
    name: 'KDE Connect',
    subtitle: 'Linux、Windows、macOS 与手机无缝跨端互联神器',
    tldr: 'KDE Connect 是开源社区打造的跨平台多设备协同工具，支持 Linux/Windows/macOS 与手机双向共享剪贴板、通知镜像、远程触控板与局域网传文件，完全免费。',
    summary:
      '不仅限于传文件——装上 KDE Connect 后，手机收到验证码电脑弹窗直接可见，电脑复制文字手机秒贴，甚至能用手机屏幕当无线触控板控制客厅电脑或翻页 PPT。',
    bodyMarkdown: `## 开源界的「全平台跨端生态协同」

如果你主用 Linux（Ubuntu / Fedora / Arch）或 Windows 搭配 Android 手机，羡慕苹果生态的接力与通用剪贴板，**KDE Connect** 就是最成熟的开源答案。

### 高频协同场景

- **双向通用剪贴板**：电脑上复制一段长命令或密码，手机端直接粘贴。
- **手机变身无线键鼠与 PPT 翻页器**：开会演示或远程控制主机时救急神器。
- **通知同步与查找手机**：戴着耳机写代码不漏接重要来电；手机塞沙发缝时电脑一键让手机最大音量响铃。`,
    platforms: ['linux', 'android', 'windows', 'macos'],
    categorySlug: 'utilities',
    tags: ['Linux必备', '开源免费', '跨端互联', '剪贴板同步'],
    version: '24.08.3',
    sizeDisplay: 'Linux 发行版仓库直装 / Android 14.8 MB / Win 62 MB',
    osRequirements: 'Linux (KDE/GNOME GSConnect)、Android 7+、Windows 10/11、macOS 12+',
    license: 'GPL-2.0 / GPL-3.0 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全开源免费',
    adFree: true,
    adFreeNote: 'KDE 开源社区出品，零广告无追踪',
    networkRequirement: '纯局域网 TLS 加密直连',
    openSource: true,
    officialUrl: 'https://kdeconnect.kde.org/',
    githubUrl: 'https://github.com/KDE/kdeconnect-kde',
    sameAs: ['https://kdeconnect.kde.org/', 'https://github.com/KDE/kdeconnect-kde'],
    testedEnv: 'Ubuntu 24.04 + Windows 11 + Android 15 实测通过',
    verifiedDate: '2026-11-26',
    publishedAt: '2026-09-20',
    updatedAt: '2026-11-26',
    rating: 4.8,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: ['希望在 Linux / Windows 与安卓手机之间实现通用剪贴板与通知互通的极客用户'],
    skipIf: ['只需要偶尔临时给陌生设备传文件（一次性局域网传文件 LocalSend 更轻快）'],
    downloadChannels: [
      { label: 'KDE Connect 官方网站', url: 'https://kdeconnect.kde.org/download.html', channelType: 'official', note: '含 Linux、Windows、macOS 与 Android 入口' },
      { label: 'F-Droid 开源安卓版', url: 'https://f-droid.org/packages/org.kde.kdeconnect_tp/', channelType: 'fdroid', note: '无 Google 服务手机首选' },
    ],
    faqs: [
      { question: 'Ubuntu GNOME 桌面能用 KDE Connect 吗？', answer: '可以，而且更推荐在 GNOME 上直接安装同协议的原生扩展 **GSConnect**，无需引入 KDE 依赖库即可与手机端 KDE Connect 完美配对。' },
    ],
    changelog: [
      { version: '24.08.3', date: '2026-11-07', highlights: ['提升 Wayland 环境下远程输入与剪贴板同步稳定性'] },
    ],
    alternativeSlugs: ['localsend', 'flameshot', 'seal'],
    featured: true,
    readMinutes: 4,
    recommendCount: 294,
    accentColor: '#0284c7',
    iconBadge: 'KC',
  },
  {
    id: 'cn-obsidian',
    slug: 'obsidian',
    siteTarget: 'cn',
    name: 'Obsidian',
    subtitle: '本地优先、永久掌握数据主权的 Markdown 双链知识库',
    tldr: 'Obsidian 是一款本地优先的跨平台 Markdown 知识管理软件，支持 Linux、Windows、macOS、iOS 与 Android，所有笔记以纯文本 .md 存于本地，个人使用完全免费。',
    summary:
      '告别云笔记倒闭、涨价锁死导出或断网无法打开的焦虑。Obsidian 直接读取本地文件夹里的 Markdown 文档，提供双向链接、白板 Canvas 与超 1800 款社区插件。',
    bodyMarkdown: `## 你的笔记应该只属于你自己的硬盘

**Obsidian** 坚持最稳固的原则：**File over App（文件高于应用）**。就算未来不再使用它，你留下的依然是清晰可读的标准 \`.md\` 文件夹。

### 为什么重度写作者和开发者偏爱 Obsidian？

- **全平台一致体验**：Linux (AppImage/Flatpak/Deb)、Windows、macOS、iOS 与 Android 全面覆盖。
- **零云端锁定**：配合 iCloud、Git 或 Remotely Save + WebDAV/S3 即可低成本多端同步。`,
    platforms: ['linux', 'windows', 'macos', 'ios', 'android'],
    categorySlug: 'productivity',
    tags: ['Markdown笔记', '双链知识库', '本地优先', 'Linux必备'],
    version: '1.8.9',
    sizeDisplay: 'Win 64 MB / Mac 82 MB / Linux 98 MB',
    osRequirements: 'Linux、Windows 10/11、macOS 12+、iOS 15+、Android 9+',
    license: '免费闭源软件（个人永久免费）',
    pricing: 'freemium',
    pricingLabel: '个人永久免费 · 官方同步可选',
    adFree: true,
    adFreeNote: '零广告、无内容审核风险、本地文件自主可控',
    networkRequirement: '100% 本地离线编辑与检索',
    openSource: false,
    officialUrl: 'https://obsidian.md/',
    sameAs: ['https://obsidian.md/'],
    testedEnv: 'Ubuntu 24.04 + Windows 11 + macOS 15 + iOS 18 实测通过',
    verifiedDate: '2026-11-29',
    publishedAt: '2026-08-30',
    updatedAt: '2026-11-29',
    rating: 4.9,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: ['需要长期沉淀个人知识体系的技术研发、研究生与独立创作者'],
    skipIf: ['需要多人实时在线协同批注编辑（多人协作优先飞书或 Notion）'],
    downloadChannels: [
      { label: 'Obsidian 官方网站', url: 'https://obsidian.md/download', channelType: 'official', note: '含 Linux AppImage/Deb/Flatpak 及全端安装包' },
      { label: 'GitHub Releases 镜像源', url: 'https://github.com/obsidianmd/obsidian-releases/releases', channelType: 'github', note: '全平台官方构建' },
      { label: '夸克网盘全端合集', url: 'https://pan.quark.cn/s/app-picks-obsidian-demo', channelType: 'quark', note: '含 Win/Mac/Android 安装包与新手模板', extractCode: 'ob18' },
    ],
    video: {
      title: 'Obsidian 零基础极简入门：5 分钟搭好个人知识库与免费多端同步',
      description: '不折腾花哨插件，带你用最短路径理解 Obsidian 仓库目录、双链用法与国内可用的多端免费同步方案。',
      provider: 'bilibili',
      videoId: 'BV1ObsidianDemo03',
      embedUrl: 'https://player.bilibili.com/player.html?bvid=BV1ObsidianDemo03&high_quality=1&danmaku=0',
      watchUrl: 'https://www.bilibili.com/video/BV1ObsidianDemo03',
      durationIso: 'PT5M12S',
      durationDisplay: '05:12',
      uploadDate: '2026-11-25',
      thumbnailUrl: '/images/video-poster-obsidian.svg',
      posterAlt: 'Obsidian 零基础入门与多端同步视频教程封面',
      chapters: [
        { name: '创建本地 Vault 仓库与三层极简目录结构', startOffset: 0, endOffset: 85, summary: '用收件箱、主题卡片、项目归档三文件夹起步。' },
        { name: '双链 [[ ]] 与反向链接实战演示', startOffset: 85, endOffset: 170, summary: '在读书笔记与日常灵感之间建立网状关联。' },
        { name: '国内免费多端同步方案对比', startOffset: 170, endOffset: 260, summary: '苹果全家桶与 Win/Linux/安卓的稳定免费同步配置。' },
        { name: '3 个必装不折腾的精选插件推荐', startOffset: 260, endOffset: 312, summary: 'Editing Toolbar、Calendar 与 Remotely Save 轻量配置。' },
      ],
    },
    faqs: [
      { question: 'Obsidian 免费版限制笔记数量或设备数量吗？', answer: '完全不限制。所有文件存在你自己本地硬盘中，不限条数、体积和安装设备数。' },
    ],
    changelog: [
      { version: '1.8.9', date: '2026-11-20', highlights: ['升级内置 Web Viewer 与所见即所得表格编辑'] },
    ],
    alternativeSlugs: ['pure-writer', 'raycast', 'immersive-translate'],
    featured: true,
    readMinutes: 5,
    recommendCount: 478,
    accentColor: '#7c3aed',
    iconBadge: 'OB',
  },
  {
    id: 'cn-bitwarden',
    slug: 'bitwarden',
    siteTarget: 'cn',
    name: 'Bitwarden',
    subtitle: '开源端到端加密、支持自托管的全平台密码管理器',
    tldr: 'Bitwarden 是一款经过第三方安全审计的开源跨平台密码管理器，支持 Linux、Windows、macOS、iOS、Android 与全浏览器自动填充，免费版不限设备与密码条数。',
    summary:
      '还在所有网站用同一套密码，或者担心闭源商业密码库涨价与数据泄露？Bitwarden 采用零知识端到端 AES-256 加密，免费版无限同步设备，极客用户更可用轻量 Rust 实现 Vaultwarden 在 Sealos 一键自托管。',
    bodyMarkdown: `## 开源界最值得信赖的全平台密码保险箱

**Bitwarden** 全面覆盖五大操作系统及主流浏览器扩展，开启系统生物识别（Face ID / Touch ID / Windows Hello）后，登录任何网站或 App 只需一秒自动填充强随机密码与通行密钥（Passkey）。

### 核心安全优势

- **免费版极具诚意**：无限保存密码、安全笔记与 Passkey，不限同时登录的设备数量。
- **支持私有自托管**：搭配开源兼容后端 **Vaultwarden**，仅需几十 MB 内存即可私有部署在自己的云服务器上。`,
    platforms: ['linux', 'windows', 'macos', 'ios', 'android'],
    categorySlug: 'security',
    tags: ['开源免费', '密码管理', '端到端加密', 'Linux必备', 'Passkey'],
    version: '2026.11.0',
    sizeDisplay: '桌面端 ~75 MB / 移动端 ~40 MB',
    osRequirements: 'Linux、Windows 10/11、macOS 12+、iOS 15+、Android 9+',
    license: 'GPL-3.0 开源协议',
    pricing: 'open-source',
    pricingLabel: '开源免费（高级 TOTP 可选付费或自托管）',
    adFree: true,
    adFreeNote: '零广告、通过 Cure53 等独立安全机构定期审计',
    networkRequirement: '首次同步需联网；离线状态下可随时查看已缓存密码库',
    openSource: true,
    officialUrl: 'https://bitwarden.com/',
    githubUrl: 'https://github.com/bitwarden/clients',
    sameAs: ['https://bitwarden.com/', 'https://github.com/bitwarden/clients'],
    testedEnv: 'Ubuntu 24.04 + Windows 11 + macOS 15 + iOS 18 + Android 15 实测通过',
    verifiedDate: '2026-11-28',
    publishedAt: '2026-09-12',
    updatedAt: '2026-11-28',
    rating: 4.9,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: ['重视账号安全、需要在手机与多台 Linux/Win/Mac 电脑之间无缝自动填密码的用户'],
    skipIf: ['坚持密码库文件完全不触网（纯离线本地密码库推荐开源的 KeePassXC）'],
    downloadChannels: [
      { label: 'Bitwarden 官方网站', url: 'https://bitwarden.com/download/', channelType: 'official', note: '全平台桌面端、移动端、CLI 与浏览器扩展' },
      { label: 'GitHub 开源发布页', url: 'https://github.com/bitwarden/clients/releases', channelType: 'github', note: '含 Linux AppImage/Deb/RPM 独立安装包' },
    ],
    faqs: [
      { question: '忘记 Bitwarden 主密码能找回吗？', answer: '不能。因为采用真正的零知识端到端加密，官方服务器也不掌握你的主密码。建议把主密码抄写在物理纸质备份卡上妥善存放。' },
    ],
    changelog: [
      { version: '2026.11.0', date: '2026-11-18', highlights: ['全面升级 Passkey 通行密钥在 iOS 18 与 Android 15 上的原生填充体验'] },
    ],
    alternativeSlugs: ['2fas-auth', 'obsidian', 'localsend'],
    featured: true,
    readMinutes: 4,
    recommendCount: 412,
    accentColor: '#175ddc',
    iconBadge: 'BW',
    sections: ['software', 'extension'],
    browsers: ['chrome', 'edge', 'firefox', 'safari'],
    wingetId: 'Bitwarden.Bitwarden',
    brewCask: 'bitwarden',
  },
  {
    id: 'cn-flameshot',
    slug: 'flameshot',
    siteTarget: 'cn',
    name: 'Flameshot 火焰截图',
    subtitle: 'Linux、Windows 与 macOS 开源跨平台高颜值截图标注工具',
    tldr: 'Flameshot 是一款基于 GPL-3.0 开源协议的免费截图标注工具，原生支持 Linux、Windows 与 macOS，自带箭头、序号气泡、模糊打码与 CLI 命令行脚本能力。',
    summary:
      '如果你在 Linux 桌面（Ubuntu/Fedora/Arch）寻找一款媲美 Snipaste 的高效截图工具，或偏爱 100% 开源可控的跨平台方案，Flameshot 的步骤序号气泡与极速标注体验无可替代。',
    bodyMarkdown: `## Linux 与开源桌面用户的首选截图标注工具

**Flameshot（火焰截图）** 选区框选后所有标注工具环绕边框展开，一步到位完成箭头、文字、步骤编号与像素化打码。

### 核心特色

- **步骤序号工具**：连续点击自动递增 ①②③④，写技术文档与 Bug 复现步骤效率翻倍。
- **Linux Wayland / X11 双兼容**：各大发行版官方仓库一条命令安装。`,
    platforms: ['linux', 'windows', 'macos'],
    categorySlug: 'utilities',
    tags: ['Linux必备', '开源免费', '截图标注', 'Snipaste平替'],
    version: '12.1.0',
    sizeDisplay: 'Linux 发行版仓库 / Win 28 MB / Mac 31 MB',
    osRequirements: 'Linux (X11/Wayland)、Windows 10/11、macOS 12+',
    license: 'GPL-3.0 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全开源免费',
    adFree: true,
    adFreeNote: '零广告、无遥测上报',
    networkRequirement: '纯本地离线运行',
    openSource: true,
    officialUrl: 'https://flameshot.org/',
    githubUrl: 'https://github.com/flameshot-org/flameshot',
    sameAs: ['https://flameshot.org/', 'https://github.com/flameshot-org/flameshot'],
    testedEnv: 'Ubuntu 24.04 + Windows 11 24H2 + macOS 15.3 实测通过',
    verifiedDate: '2026-11-22',
    publishedAt: '2026-09-28',
    updatedAt: '2026-11-22',
    rating: 4.7,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: ['Linux 桌面开发者以及坚持 100% 开源合规的跨平台办公用户'],
    skipIf: ['在 Windows 上重度依赖自动窗口元素识别与多图贴图缩放（优先选 Snipaste）'],
    downloadChannels: [
      { label: '官方网站下载', url: 'https://flameshot.org/#download', channelType: 'official', note: '含 Linux Flatpak/AppImage、Win MSI 与 Mac DMG' },
      { label: 'GitHub Releases', url: 'https://github.com/flameshot-org/flameshot/releases', channelType: 'github', note: '完整构建产物与校验值' },
    ],
    faqs: [
      { question: 'Flameshot 和 Snipaste 怎么选？', answer: 'Linux 桌面或刚需 GPL 开源协议和步骤编号标注选 Flameshot；Windows 追求自动窗口边界识别和 F3 贴图选 Snipaste。' },
    ],
    changelog: [
      { version: '12.1.0', date: '2026-09-15', highlights: ['改进高分屏标注字体清晰度与 Wayland 兼容'] },
    ],
    alternativeSlugs: ['snipaste', 'sharex', 'shottr', 'kde-connect'],
    featured: false,
    readMinutes: 3,
    recommendCount: 231,
    accentColor: '#9333ea',
    iconBadge: 'FS',
  },
  {
    id: 'cn-goodlinks',
    slug: 'goodlinks',
    siteTarget: 'cn',
    name: 'GoodLinks',
    subtitle: '买断制、纯离线、支持 iCloud 同步的 Apple 生态稍后阅读神器',
    tldr: 'GoodLinks 是一款面向 iOS、iPadOS 与 macOS 的买断制稍后阅读应用，支持一键抓取网页正文纯离线归档、标签整理与 iCloud 端到端同步，零账号零广告。',
    summary:
      '随着 Pocket 停服与传统稍后阅读服务纷纷转向高价年费订阅，越来越多苹果用户开始回归本地优先工具。GoodLinks 不建私有账号体系、不做社交信息流，只把「收藏链接、纯净离线阅读、全文检索与 Markdown 导出」打磨到极致。',
    bodyMarkdown: `## 告别稍后阅读软件的订阅焦虑与「收藏吃灰」

无论是微信文章、海外技术博客还是深度行业长文，浏览器开几十个标签页既吃内存又容易丢失。**GoodLinks** 走的是最纯粹的独立开发路线：一次买断覆盖 iPhone、iPad 与 Mac 三端，数据全部经由你自己的 **iCloud** 私有容器同步，开发者完全看不到你的阅读清单。

### 核心实测亮点

- **极速离线正文提取**：通过系统分享菜单保存链接后，自动剔除侧边栏、悬浮弹窗与推广条，图片与代码块一并缓存到本地，坐飞机或地铁断网也能顺畅读完。
- **出版级排版与标注**：自由切换衬线/无衬线字体、护眼米黄/纯黑背景，支持多色段落高亮与批注，读完可一键以标准 Markdown 格式导出至 **Obsidian** 或 **Drafts**。
- **零侵入式键盘与快捷指令支持**：macOS 与 iPad 外接键盘支持 \`J/K\` 上下翻篇、\`A\` 归档与 \`S\` 加星标，还完整开放 Apple Shortcuts 动作。

### 优点与不足

- **优点**：买断制性价比极高、启动零延迟、iCloud 同步稳定、支持自定义规则适配难抓取网站。
- **不足**：仅限苹果生态（无 Windows / Android 客户端），且不内置免费云端网页快照代理，需要付费墙登录态的文章建议直接在浏览器登录后用扩展抓取。

### 上手配置建议

1. 在 Safari 扩展与 iOS 分享菜单中将 GoodLinks 置顶，遇到长文直接点击「Add to GoodLinks」并顺手打上 \`tech\` 或 \`read-later\` 标签。
2. 在设置中开启「自动归档已读文章」与「仅 Wi-Fi 下载离线图片」，既省流量又能保持待读列表清爽。`,
    platforms: ['ios', 'macos'],
    categorySlug: 'reading',
    tags: ['iOS必备', '买断制', '稍后阅读', '纯离线', 'iCloud同步'],
    version: '2.5.4',
    sizeDisplay: 'iOS 14.8 MB / macOS 18.2 MB',
    osRequirements: 'iOS 16.0+、iPadOS 16.0+、macOS 13.0+',
    license: '一次性买断软件（无强制订阅）',
    pricing: 'paid',
    pricingLabel: '买断制（约 ¥68 通用三端）',
    adFree: true,
    adFreeNote: '零广告、无账号注册、无第三方追踪器',
    networkRequirement: '抓取网页与 iCloud 同步需联网；已收藏文章 100% 离线阅读',
    openSource: false,
    officialUrl: 'https://goodlinks.app/',
    sameAs: ['https://goodlinks.app/', 'https://apps.apple.com/cn/app/goodlinks/id1474335294'],
    testedEnv: 'iOS 18.3 (iPhone 16 Pro) + macOS Sequoia 15.3 实测通过',
    verifiedDate: '2026-12-01',
    publishedAt: '2026-11-26',
    updatedAt: '2026-12-01',
    rating: 4.9,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '主力设备为 iPhone、iPad 与 Mac，希望远离按年续费订阅制的深度长文读者',
      '需要将阅读高亮批注一键导出为 Markdown 沉淀进 Obsidian 知识库的用户',
      '经常在高铁、航班或弱网环境下集中消化技术文档与外刊的通勤族',
    ],
    skipIf: [
      '日常跨 Windows 或 Android 同步阅读（全平台开源自托管稍后阅读建议选 Wallabag 或 Omnivore 社区分支）',
      '需要深度管理几百页学术 PDF 论文与文献引用（科研 PDF 管理请选 Zotero）',
    ],
    downloadChannels: [
      { label: 'App Store 官方下载', url: 'https://apps.apple.com/cn/app/goodlinks/id1474335294', channelType: 'appstore', note: '一次购买通用 iPhone / iPad / Mac 三端' },
      { label: 'GoodLinks 官方网站', url: 'https://goodlinks.app/', channelType: 'official', note: '查看 Safari 扩展与快捷指令自动化文档' },
    ],
    faqs: [
      { question: 'GoodLinks 买断后还需要每年付费更新吗？', answer: '不需要强制续费。已购买的版本与核心稍后阅读、iCloud 同步及离线保存功能永久可用；开发者仅提供完全可选的年度新功能赞赏支持，不续费也不会削减已有功能。' },
      { question: 'GoodLinks 能保存微信公众号文章和海外博客吗？', answer: '可以。实测绝大多数技术博客、Substack、Medium 与公众号网页版都能干净提取正文与配图；遇到需要登录态的页面，用 Safari 扩展直接抓取当前 DOM 即可。' },
    ],
    changelog: [
      { version: '2.5.4', date: '2026-11-22', highlights: ['优化中文长文代码块横向滚动体验', '新增高亮批注按标签批量导出 Markdown 模板'] },
    ],
    alternativeSlugs: ['obsidian', 'pure-writer', 'drafts'],
    featured: true,
    readMinutes: 4,
    recommendCount: 336,
    accentColor: '#0ea5e9',
    iconBadge: 'GL',
  },
  {
    id: 'cn-drafts',
    slug: 'drafts',
    siteTarget: 'cn',
    name: 'Drafts',
    subtitle: '打开即写、零延迟捕捉灵感并一键分发全平台的速记入口',
    tldr: 'Drafts 是一款专为 iOS、iPadOS 与 macOS 打造的「文本起始点」速记工具，冷启动秒开空白页直接输入，并可通过动作流一键将文字分发至备忘录、日历、Obsidian 或邮件。',
    summary:
      '很多灵感转瞬即逝，等你选好笔记软件、翻找文件夹再点新建，脑子里的句子早就忘光了。Drafts 的核心哲学是「先记录，后决定去哪」：打开 App 键盘就已经弹起，写完后再一键路由到任意工作流。',
    bodyMarkdown: `## 先把想法倒出来，再决定它该去哪里

市面上绝大多数笔记软件都要求你先思考分类和目录，而 **Drafts** 反其道而行之——它把自己定位为苹果生态的 **文字收件箱（Where Text Starts）**。无论在 iPhone 锁屏小组件、Apple Watch 语音听写，还是 Mac 全局快捷键 \`⌘ + ⇧ + 2\`，都能在 **0.2 秒内** 直接落字。

### 核心实测亮点

- **极致零延迟启动**：原生 Swift 架构配合纯文本数据库，即便累计存下 5000 条草稿，冷启动依然瞬间就绪。
- **强大的动作流（Actions）分发**：写完一段文字后，点一下右侧动作即可「追加到 Obsidian 今日日记」「创建系统提醒事项」「转为 Markdown 邮件」或「复制到剪贴板并自动归档」。
- **多端实时 iCloud 同步**：在手机通勤时语音速记的提纲，回到工位打开 Mac 版 Drafts 已经稳稳躺在顶部收件箱里。

### 优点与不足

- **优点**：全平台启动速度第一梯队、Markdown 语法高亮舒服、社区动作目录（Action Directory）拥有数千个免费脚本。
- **不足**：仅支持苹果生态；免费版已够日常速记与基础分享，但自定义 JavaScript 动作、自定义主题与工作区（Workspaces）需要 Pro 订阅。

### 高频配置技巧

1. 在 iPhone 锁屏或控制中心放入 Drafts「新建草稿」快捷入口，彻底替代缓慢的备忘录冷启动。
2. 在社区动作库安装「Send to Obsidian」或「Append to iCloud File」，实现 Drafts 速记收集 + Obsidian 深度整理的黄金组合。`,
    platforms: ['ios', 'macos'],
    categorySlug: 'productivity',
    tags: ['iOS效率', '速记入口', 'Markdown', '工作流分发', 'iCloud同步'],
    version: '45.2.0',
    sizeDisplay: 'iOS 31.6 MB / macOS 34.4 MB',
    osRequirements: 'iOS 16.0+、iPadOS 16.0+、macOS 13.0+、watchOS 9+',
    license: '免费增值（核心速记与 iCloud 同步永久免费）',
    pricing: 'freemium',
    pricingLabel: '基础速记免费 · Pro 进阶工作流可选订阅',
    adFree: true,
    adFreeNote: '零广告、界面克制、数据存于私人 iCloud',
    networkRequirement: '100% 离线记录（iCloud 多端同步时联网）',
    openSource: false,
    officialUrl: 'https://getdrafts.com/',
    sameAs: ['https://getdrafts.com/', 'https://apps.apple.com/cn/app/drafts/id1236254471'],
    testedEnv: 'iOS 18.3 (iPhone 16 Pro) + macOS Sequoia 15.3 实测通过',
    verifiedDate: '2026-12-01',
    publishedAt: '2026-11-25',
    updatedAt: '2026-12-01',
    rating: 4.8,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '经常随时闪现灵感、讨厌打开重型笔记软件等待加载的苹果生态创作者',
      '习惯「Drafts 闪电收集 → Obsidian / Todoist 归档处理」工作流的效率用户',
      '需要在 Apple Watch 上快速语音转文字记下待办事项的上班族',
    ],
    skipIf: [
      '需要在笔记中插入大量图片、表格与 PDF 附件（Drafts 专注纯文本与 Markdown）',
      '日常使用 Windows 或 Android 主力设备（跨平台轻量速记可考虑 Obsidian + QuickAdd）',
    ],
    downloadChannels: [
      { label: 'App Store 官方下载', url: 'https://apps.apple.com/cn/app/drafts/id1236254471', channelType: 'appstore', note: '覆盖 iOS / iPadOS / macOS / watchOS' },
      { label: 'Drafts 官方网站', url: 'https://getdrafts.com/', channelType: 'official', note: '含社区 Action 动作目录与中文入门文档' },
    ],
    faqs: [
      { question: '不订阅 Drafts Pro，免费版够日常使用吗？', answer: '非常够用。免费版包含无限条数纯文本记录、iCloud 多端同步、系统语音听写、基础 Markdown 预览以及调用大量社区现成动作，只有自定义编辑动作与多工作区筛选才需要 Pro。' },
      { question: 'Drafts 和纯纯写作、Obsidian 有什么区别？', answer: 'Drafts 定位是「文本临时中转站」，强项是 0.2 秒打开即写并一键转发；纯纯写作适合沉浸式打磨万字长文；Obsidian 则是用来长期存放与双向链接的永久知识库。三者经常搭配使用。' },
    ],
    changelog: [
      { version: '45.2.0', date: '2026-11-18', highlights: ['新增 iOS 18 控制中心一键速记按钮', '优化 macOS 全局快速捕捉弹窗的中文输入法候选框定位'] },
    ],
    alternativeSlugs: ['obsidian', 'pure-writer', 'goodlinks'],
    featured: false,
    readMinutes: 4,
    recommendCount: 268,
    accentColor: '#2563eb',
    iconBadge: 'DR',
  },
  {
    id: 'cn-2fas-auth',
    slug: '2fas-auth',
    siteTarget: 'cn',
    name: '2FAS Auth',
    subtitle: '开源免费、无广告、支持 iCloud/Google Drive 加密同步的两步验证器',
    tldr: '2FAS Auth 是一款 GPL-3.0 开源免费的跨平台两步验证器（2FA），支持 iOS 与 Android，无强制账号登录、支持云端加密同步与离线明文/加密备份，完美替代闭源 Authy。',
    summary:
      '随着 Authy 关闭桌面端且绑定手机号机制饱受诟病，Google Authenticator 又长期缺乏端到端加密细节，完全开源透明的 2FAS Auth 成为目前最均衡的手机端 TOTP 两步验证首选。',
    bodyMarkdown: `## 换手机不再丢令牌：开源透明的 2FA 验证器标杆

GitHub、Cloudflare、Apple ID、NAS 以及各类金融账号开启两步验证（2FA）早已是数字安全底线，但很多老牌验证器要么闭源捆绑账号、要么换机迁移繁琐。**2FAS Auth** 代码全量开源，既不需要注册专属账号，又能无缝借用系统的 iCloud 或 Google Drive 完成端到端加密同步。

### 核心实测亮点

- **零账号门槛 + 端到端加密云备份**：iOS 走 iCloud Keychain / CloudKit，Android 走 Google Drive，且可叠加自定义强加密口令，彻底避免「手机摔坏导致全部账号锁死」的惨剧。
- **一键本地导出备份**：随时生成 \`.2fas\` 加密备份文件存入 U 盘或私有 NAS，换跨阵营手机（如 iPhone 换安卓）扫码或导入文件 30 秒搞定全量迁移。
- **浏览器扩展一键推送**：搭配开源 Chrome/Edge/Firefox 扩展，电脑登录网站需要 6 位动态码时，手机弹出确认通知，点一下自动填入网页，告别低头抄数字。

### 优点与不足

- **优点**：完全免费无内购、GPL-3.0 开源可审计、支持分组折叠与搜索、支持 Face ID/指纹锁与隐藏验证码防偷窥模式。
- **不足**：暂无独立桌面端软件（需通过浏览器扩展联动手机），且国内无 GMS 的安卓手机无法直接使用 Google Drive 自动云同步，需改用手动定期导出备份文件。

### 安全迁移建议

1. 从 Google Authenticator 迁移时，直接在旧软件选择「转移账号 → 导出二维码」，用 2FAS 扫一次即可批量导入全部条目。
2. 务必开启「加密备份密码」并定期导出离线备份文件，与主密码隔离存放。`,
    platforms: ['ios', 'android'],
    categorySlug: 'security',
    tags: ['开源免费', '两步验证', '2FA', 'Authy平替', '隐私安全'],
    version: '5.4.8',
    sizeDisplay: 'iOS 27.4 MB / Android 22.1 MB',
    osRequirements: 'iOS 15.0+、Android 8.0+',
    license: 'GPL-3.0 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全开源免费 · 无内购',
    adFree: true,
    adFreeNote: '零广告、无商业追踪、无需注册账号',
    networkRequirement: '日常生成 TOTP 动态码 100% 离线运行（云备份时联网）',
    openSource: true,
    officialUrl: 'https://2fas.com/',
    githubUrl: 'https://github.com/twofas',
    sameAs: ['https://2fas.com/', 'https://github.com/twofas'],
    testedEnv: 'iOS 18.3 (iPhone 16 Pro) + Android 15 (小米 15) 实测通过',
    verifiedDate: '2026-12-01',
    publishedAt: '2026-11-24',
    updatedAt: '2026-12-01',
    rating: 4.9,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '寻找 Authy 或 Google Authenticator 开源透明替代品的 iOS 与 Android 用户',
      '重视账号安全、坚持密码库（Bitwarden）与两步验证器分离存放的进阶用户',
      '经常在电脑浏览器登录 GitHub、AWS、Cloudflare 等后台的开发者与运维人员',
    ],
    skipIf: [
      '只想在一个软件里同时管理密码与 2FA 动态码（单应用集成可直接使用 Bitwarden 付费版或 Vaultwarden 自托管）',
      '完全不使用手机、需要纯桌面离线 TOTP 工具（桌面端开源可选 KeePassXC）',
    ],
    downloadChannels: [
      { label: 'App Store 官方下载', url: 'https://apps.apple.com/app/2fa-authenticator-2fas/id1217793794', channelType: 'appstore', note: 'iPhone 与 iPad 原生支持 iCloud 加密同步' },
      { label: 'Google Play 官方下载', url: 'https://play.google.com/store/apps/details?id=com.twofasapp', channelType: 'playstore', note: 'Android 官方版，支持 Google Drive 备份' },
      { label: 'GitHub Releases 开源发布页', url: 'https://github.com/twofas/2fas-android/releases', channelType: 'github', note: '提供 Android 纯净原版 APK 与完整源码' },
    ],
    video: {
      title: '2FAS Auth 4 分钟完全指南：从谷歌验证器无痛迁移、加密备份与电脑一键填码',
      description: '实机演示如何 30 秒批量导入旧验证器令牌、设置端到端加密离线备份，以及配置浏览器扩展实现电脑端一键推送填充 6 位验证码。',
      provider: 'bilibili',
      videoId: 'BV1TwoFasDemo04',
      embedUrl: 'https://player.bilibili.com/player.html?bvid=BV1TwoFasDemo04&high_quality=1&danmaku=0',
      watchUrl: 'https://www.bilibili.com/video/BV1TwoFasDemo04',
      durationIso: 'PT4M06S',
      durationDisplay: '04:06',
      uploadDate: '2026-11-29',
      thumbnailUrl: '/images/video-poster-2fas-auth.svg',
      posterAlt: '2FAS Auth 开源两步验证器迁移与备份视频教程封面',
      chapters: [
        { name: '为什么建议把 2FA 与密码管理器分离存放', startOffset: 0, endOffset: 52, summary: '解析单点泄露风险与开源 2FAS Auth 的安全模型。' },
        { name: '30 秒从 Google Authenticator 批量扫码迁移', startOffset: 52, endOffset: 120, summary: '演示二维码批量导出导入，并配置分组与自定义图标。' },
        { name: '开启端到端加密云同步与离线防丢备份', startOffset: 120, endOffset: 185, summary: '设置高强度备份口令，演示跨 iOS/Android 导入 .2fas 文件。' },
        { name: '安装浏览器扩展实现电脑一键自动填码', startOffset: 185, endOffset: 246, summary: '配对 Chrome/Edge 扩展，告别手动抄写 6 位动态验证码。' },
      ],
    },
    faqs: [
      { question: '国内安卓手机没有 Google 服务，2FAS Auth 怎么备份数据？', answer: '在「设置 → 2FAS 备份」中选择「导出到文件」，设置加密密码后生成本地 .2fas 加密文件，将其保存到坚果云、私有 NAS 或离线 U 盘即可，安全度与云同步同样可靠。' },
      { question: '把 2FAS 装在手机上，断网或飞行模式下能正常出验证码吗？', answer: '完全可以。TOTP 动态码基于本地密钥与设备系统时间计算，不需要任何网络连接，只要手机时间校准准确即可秒出验证码。' },
    ],
    changelog: [
      { version: '5.4.8', date: '2026-11-20', highlights: ['优化浏览器扩展配对推送延迟', '新增 iOS 18 锁屏快速搜索验证器小组件'] },
    ],
    alternativeSlugs: ['bitwarden', 'obtainium'],
    featured: true,
    readMinutes: 4,
    recommendCount: 382,
    accentColor: '#dc2626',
    iconBadge: '2F',
  },
  {
    id: 'cn-powertoys',
    slug: 'powertoys',
    siteTarget: 'cn',
    name: 'Microsoft PowerToys',
    subtitle: '微软官方开源的 Windows 11 终极效率增强工具箱',
    tldr: 'Microsoft PowerToys 是微软官方维护的 MIT 开源免费工具套件，一套集成 FancyZones 高级分屏、离线 OCR 文本提取、全局取色、批量改名与命令面板，Windows 11 装机必装。',
    summary:
      '与其到处下载十几个来历不明的 Windows 小插件，不如直接装微软工程师亲手打造的开源瑞士军刀。PowerToys 内置超过 25 项高实用度模块，每一项都能独立开关，零广告且深度贴合 Win11 原生交互。',
    bodyMarkdown: `## 一套顶十个：微软工程师给高阶用户的官方「外挂」

很多人吐槽 Windows 11 缺少开箱即用的精细效率工具，其实微软早就把最硬核的增强能力放进了 GitHub 开源项目 **Microsoft PowerToys** 里。它并非系统臃肿捆绑，而是模块化设计——用不到的模块一键关掉，绝不白占内存。

### 实测最值得开启的 6 大王牌模块

- **FancyZones（高级窗口分屏）**：带鱼屏与 4K 显示器救星！按住 \`Shift\` 拖曳窗口即可精准吸附进自定义三栏、田字格或主副屏布局，远胜系统默认四分屏。
- **Text Extractor（离线屏幕 OCR）**：按 \`Win + Shift + T\` 框选视频画面、不可复制网页或报错弹窗，直接调用 Windows 原生离线 OCR 引擎秒提中英文文字。
- **Command Palette / PowerToys Run**：按 \`Alt + Space\` 呼出极速命令启动器，算汇率、搜程序、杀进程、查计算器一气呵成。
- **Always On Top（任意窗口置顶）**：按 \`Win + Ctrl + T\` 给任意计算器、文档或会议窗口加上高亮边框强制置顶。
- **PowerRename & Image Resizer**：集成到右键菜单的正则批量重命名与批量压缩图片尺寸工具，处理上百张素材仅需两秒。
- **Color Picker & Peek**：按 \`Win + Shift + C\` 全局放大镜吸色（直接复制 HEX/RGB），按 \`Ctrl + Space\` 像 macOS 一样快速空格预览文件。

### 优点与不足

- **优点**：微软官方签名且 MIT 完全开源、模块可按需单独启用、深度兼容高分屏与 Win11 原生视觉。
- **不足**：安装包体积较大（含完整 .NET 运行时），如果把 25 个模块全开会占用约 250~350MB 内存，强烈建议只开启自己高频用到的 5~8 个模块。

### 装机调优建议

1. 首次安装完成后，在左侧仪表盘先关闭不常用的鼠标荧光笔、视频会议静音等模块，将常驻内存压到 **100MB 以内**。
2. 搭配 **Everything** 或 **Listary** 一起使用时，建议将 PowerToys Run 快捷键改掉或关闭，避免快捷键冲突。`,
    platforms: ['windows'],
    categorySlug: 'utilities',
    tags: ['Windows11必备', '微软官方', '开源免费', '窗口分屏', '离线OCR'],
    version: '0.87.1',
    sizeDisplay: 'Windows 248 MB（x64 / ARM64 官方安装器）',
    osRequirements: 'Windows 10 2004+ 或 Windows 11（64位 / ARM64）',
    license: 'MIT 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全开源免费',
    adFree: true,
    adFreeNote: '微软官方开源项目，零广告零推广',
    networkRequirement: '全部核心效率模块 100% 本地离线运行',
    openSource: true,
    officialUrl: 'https://learn.microsoft.com/zh-cn/windows/powertoys/',
    githubUrl: 'https://github.com/microsoft/PowerToys',
    sameAs: [
      'https://learn.microsoft.com/zh-cn/windows/powertoys/',
      'https://github.com/microsoft/PowerToys',
    ],
    testedEnv: 'Windows 11 24H2（4K + 2K 双屏，x64）实测通过',
    verifiedDate: '2026-12-01',
    publishedAt: '2026-11-27',
    updatedAt: '2026-12-01',
    rating: 4.9,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '使用 2K/4K 大屏或超宽带鱼屏，急需精准窗口分屏排版的 Windows 办公与开发用户',
      '不想安装杂乱第三方插件，希望一套官方开源工具搞定离线 OCR、取色、批量改图与文件预览的用户',
      '刚从 macOS 转向 Windows，怀念空格预览（Peek）与全局命令面板的跨平台用户',
    ],
    skipIf: [
      '使用内存仅 8GB 的老旧低配办公本且只需要单一功能（如只要秒搜请直接用 1.8MB 的 Everything）',
      '使用 Windows 7 等老旧系统（PowerToys 仅支持 Win10 2004 及以上）',
    ],
    downloadChannels: [
      { label: 'GitHub Releases 官方发布', url: 'https://github.com/microsoft/PowerToys/releases', channelType: 'github', note: '区分 x64 与 ARM64 安装包，更新最快' },
      { label: 'Winget 命令行直装', url: 'https://learn.microsoft.com/zh-cn/windows/powertoys/install', channelType: 'winget', installCommand: 'winget install Microsoft.PowerToys --source winget', note: 'Windows 终端一行命令自动下载安装' },
      { label: '夸克网盘高速分流', url: 'https://pan.quark.cn/s/app-picks-powertoys-demo', channelType: 'quark', note: '国内高速镜像（x64 官方原版签名校验）', extractCode: 'pt87' },
    ],
    video: {
      title: 'Microsoft PowerToys 6 分钟保姆级实战：必开的 6 个神级模块与低内存精简配置',
      description: '从零演示 PowerToys 精简内存设置、FancyZones 带鱼屏自定义三分屏、Win+Shift+T 离线 OCR 抠字、任意窗口置顶与右键批量改名技巧。',
      provider: 'bilibili',
      videoId: 'BV1PowerToysDemo05',
      embedUrl: 'https://player.bilibili.com/player.html?bvid=BV1PowerToysDemo05&high_quality=1&danmaku=0',
      watchUrl: 'https://www.bilibili.com/video/BV1PowerToysDemo05',
      durationIso: 'PT6M15S',
      durationDisplay: '06:15',
      uploadDate: '2026-11-30',
      thumbnailUrl: '/images/video-poster-powertoys.svg',
      posterAlt: 'Microsoft PowerToys 必开模块与分屏实战视频教程封面',
      chapters: [
        { name: '安装与 10 秒关闭冗余模块控制内存', startOffset: 0, endOffset: 78, summary: '演示 Winget 一键安装并在仪表盘精简后台常驻进程。' },
        { name: 'FancyZones 自定义带鱼屏与双屏分屏模板', startOffset: 78, endOffset: 175, summary: '定制左 40% 浏览器 + 右 60% 编辑器布局并演示 Shift 拖拽吸附。' },
        { name: 'Text Extractor 离线 OCR 与高级粘贴纯文本', startOffset: 175, endOffset: 268, summary: '演示直接从加密视频画面中秒提中文代码与表格文本。' },
        { name: 'Peek 空格预览、批量改图与任意窗口置顶', startOffset: 268, endOffset: 375, summary: '串联日常高频文件整理快捷键，大幅减少鼠标点击。' },
      ],
    },
    faqs: [
      { question: 'PowerToys 开启后会拖慢 Windows 11 开机速度吗？', answer: '只要关闭不用的模块，实测开机仅增加不到 1 秒延迟。建议在常规设置中开启「以管理员身份运行」，否则在任务管理器等高权限窗口上快捷键会失效。' },
      { question: 'Text Extractor 离线 OCR 识别不了中文怎么办？', answer: '它调用的是 Windows 系统语言包的 OCR 引擎。在 Windows「设置 → 时间和语言 → 语言和区域」中确认已安装「中文（简体）」语言功能，重启 PowerToys 即可秒识中文。' },
    ],
    changelog: [
      { version: '0.87.1', date: '2026-11-24', highlights: ['新增高级粘贴（Advanced Paste）本地剪贴板格式转换增强', '进一步降低 Peek 文件预览与 Workspaces 内存开销'] },
    ],
    alternativeSlugs: ['listary', 'everything', 'sharex', 'raycast'],
    featured: true,
    readMinutes: 5,
    recommendCount: 468,
    accentColor: '#0078d4',
    iconBadge: 'PT',
  },
  {
    id: 'cn-sharex',
    slug: 'sharex',
    siteTarget: 'cn',
    name: 'ShareX',
    subtitle: '完全开源免费的全能截图、录屏、GIF 与离线 OCR 标杆',
    tldr: 'ShareX 是一款 GPL-3.0 开源免费的 Windows 全能屏幕捕捉与自动化工具，集滚动长截图、MP4/GIF 高清录屏、步骤编号标注、离线 OCR 与图床自动上传于一身。',
    summary:
      '如果说 Snipaste 胜在轻巧与 F3 贴图，那么在 GitHub 斩获数万 Star 的 ShareX 则是 Windows 截图与录屏领域的「终极工作流怪兽」：从滚动截长网页、录制轻量 GIF 动图到自动加水印上传私有图床，全流程自动化零收费。',
    bodyMarkdown: `## 写教程、报 Bug、做图床的一站式开源王者

对于技术博主、产品经理和软件测试工程师来说，截一张图往往只是开始——紧接着还要打马赛克、标步骤序号、压缩体积，或者把操作录成 10 秒 GIF 发到工单里。**ShareX** 把这套繁琐流程浓缩成一条「截图后自动执行任务链」。

### 核心实测亮点

- **真·高质量 GIF 与 MP4 录屏**：首次使用时在设置里一键自动拉取 FFmpeg，即可按区域录制 60fps 无水印 MP4 或高画质调色板 GIF，体积比传统录屏软件小一半。
- **强大的标注与步骤气泡**：自带自动递增的 ①②③ 步骤标记、放大镜局部特写、智能模糊与像素化打码，写图文说明书极其专业。
- **滚动长截图与离线 OCR**：支持自定义滚轮步进拼接超长网页和代码窗口，并可调用本地 OCR 提取图片文字。
- **80+ 图床与自定义 S3/GitHub 上传**：截图完成后可自动上传到 Cloudflare R2、阿里云 OSS 或自建图床，并把 Markdown 图片链接直接写进剪贴板。

### 优点与不足

- **优点**：100% 开源免费无水印、自动化能力无出其右、提供绿色免安装便携版、几乎不弹任何打扰提示。
- **不足**：默认菜单项繁多、上手学习曲线比 Snipaste 略陡；且首次使用时建议关闭「截图后自动上传到公开图床（Imgur）」以防误传隐私截图。

### 新手避坑必调 3 项设置

1. **务必先关掉自动上传**：主界面点击「截图后任务」，取消勾选「上传图片」，只保留「复制到剪贴板」与「保存图片到文件」。
2. **自定义顺手快捷键**：在「快捷键设置」中把区域截图设为 \`Ctrl + Alt + A\`，录制 GIF 设为 \`Shift + PrintScreen\`。
3. **一键下载内置 FFmpeg**：进入「任务设置 → 屏幕录像 → 屏幕录像选项」，点击下载 FFmpeg 即可立刻开启高清录屏与 GIF 导出。`,
    platforms: ['windows'],
    categorySlug: 'utilities',
    tags: ['开源免费', '截图录屏', 'GIF制作', '图床工作流', 'Windows神器'],
    version: '16.1.0',
    sizeDisplay: 'Windows 12.6 MB（绿色便携版 / 安装版）',
    osRequirements: 'Windows 10 / Windows 11（64位，需 .NET 8）',
    license: 'GPL-3.0 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全开源免费 · 无水印',
    adFree: true,
    adFreeNote: '纯开源社区维护，零广告零付费解锁',
    networkRequirement: '截图、录屏、GIF 与本地 OCR 100% 离线运行（上传图床时联网）',
    openSource: true,
    officialUrl: 'https://getsharex.com/',
    githubUrl: 'https://github.com/ShareX/ShareX',
    sameAs: ['https://getsharex.com/', 'https://github.com/ShareX/ShareX'],
    testedEnv: 'Windows 11 24H2 (2560x1440 125% DPI) 实测通过',
    verifiedDate: '2026-12-01',
    publishedAt: '2026-11-26',
    updatedAt: '2026-12-01',
    rating: 4.9,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '需要高频制作无水印 GIF 动图、录制短教学视频与滚动长截图的技术博主与测试人员',
      '使用 Markdown 写文档，希望截图后自动压缩并上传至私有 S3/OSS/R2 图床的开发者',
      '坚持 100% GPL 开源合规、拒绝商业截图软件水印与付费墙的 Windows 用户',
    ],
    skipIf: [
      '只需要最极简的 F1 截图 + F3 桌面置顶贴图（轻量贴图日常首选 Snipaste）',
      '需要多机位直播推流或长时间游戏高码率录像（专业录屏直播请选 OBS Studio）',
    ],
    downloadChannels: [
      { label: 'ShareX 官方网站', url: 'https://getsharex.com/', channelType: 'official', note: '官方直链，提供安装版与绿色便携版' },
      { label: 'GitHub Releases 开源发布', url: 'https://github.com/ShareX/ShareX/releases', channelType: 'github', note: '推荐下载 ShareX-portable.zip 绿色免安装版' },
      { label: 'Winget 命令行安装', url: 'https://getsharex.com/', channelType: 'winget', installCommand: 'winget install ShareX.ShareX', note: 'Windows 终端一键安装' },
      { label: '蓝奏云绿色便携镜像', url: 'https://app-picks.lanzoum.com/sharex-demo', channelType: 'lanzou', note: '12.6MB 原版便携压缩包直下', extractCode: 'sx16' },
    ],
    video: {
      title: 'ShareX 5 分钟从入门到封神：新手必关隐私项、高清 GIF 录屏与自动图床配置',
      description: '避开新手最容易踩的「自动上传」坑，演示 ShareX 步骤编号标注、一键配置 FFmpeg 录制 60fps 轻量 GIF、滚动长网页截图以及自定义 Markdown 图床工作流。',
      provider: 'bilibili',
      videoId: 'BV1ShareXDemo06',
      embedUrl: 'https://player.bilibili.com/player.html?bvid=BV1ShareXDemo06&high_quality=1&danmaku=0',
      watchUrl: 'https://www.bilibili.com/video/BV1ShareXDemo06',
      durationIso: 'PT5M28S',
      durationDisplay: '05:28',
      uploadDate: '2026-11-30',
      thumbnailUrl: '/images/video-poster-sharex.svg',
      posterAlt: 'ShareX 截图录屏与 GIF 自动化工作流视频教程封面',
      chapters: [
        { name: '装完第一步：关闭自动上传保护隐私', startOffset: 0, endOffset: 65, summary: '演示在「截图后任务」中取消自动上传，设定本地按月归档目录。' },
        { name: '一键下载 FFmpeg 录制高画质无水印 GIF', startOffset: 65, endOffset: 158, summary: '实测录制 15 秒软件演示 GIF，对比清晰度与仅 1.4MB 的文件体积。' },
        { name: '滚动长截图与步骤序号标注实战', startOffset: 158, endOffset: 242, summary: '用自动递增序号、放大镜与打码工具 30 秒做出出版级教程配图。' },
        { name: '配置自定义快捷键与 Markdown 私有图床', startOffset: 242, endOffset: 328, summary: '截图自动生成带圆角阴影的图片并复制标准 Markdown 链接。' },
      ],
    },
    faqs: [
      { question: 'ShareX 和 Snipaste 应该选哪一个？', answer: '两者定位其实高度互补：Snipaste 的核心绝技是像素级元素识别与 F3 桌面悬浮贴图；ShareX 强在无水印 GIF/MP4 录屏、滚动长图、自动加圆角水印和图床自动化。不少重度用户两款同时装。' },
      { question: '为什么我刚用 ShareX 录屏提示找不到 FFmpeg？', answer: '为了保持安装包仅 12MB 轻巧，ShareX 默认不内置 FFmpeg。只需在「任务设置 → 屏幕录像 → 屏幕录像选项」里点一下「下载」按钮，程序会自动拉取官方 FFmpeg 到本地工具目录。' },
    ],
    changelog: [
      { version: '16.1.0', date: '2026-11-14', highlights: ['升级标注编辑器圆角与阴影渲染引擎', '改进多显示器不同缩放率下的区域录屏框选精度'] },
    ],
    alternativeSlugs: ['snipaste', 'flameshot', 'powertoys'],
    featured: true,
    readMinutes: 5,
    recommendCount: 409,
    accentColor: '#1e40af',
    iconBadge: 'SX',
  },
  {
    id: 'cn-listary',
    slug: 'listary',
    siteTarget: 'cn',
    name: 'Listary',
    subtitle: '双击 Ctrl 秒搜文件与增强「打开/保存」弹窗的 Windows 效率神器',
    tldr: 'Listary 是一款极速 Windows 文件搜索与文件对话框增强工具，双击 Ctrl 毫秒级搜全盘文件、支持拼音首字母检索，并在微信/浏览器「打开/保存」弹窗一键瞬移当前目录。',
    summary:
      '如果你觉得 Everything 只适合找文件却不够像 macOS Spotlight，而系统「打开/保存」弹窗每次都要一层层点进七八级文件夹令人抓狂，Listary 用一个双击 Ctrl 搜索框与「快速切换（Quick Switch）」功能把这两大痛点一次根治。',
    bodyMarkdown: `## 用过就回不去的「打开/保存对话框瞬移术」

很多老牌 Windows 效率玩家电脑里同时装着 Everything 和 **Listary**，甚至最终把日常 90% 的检索交给了 Listary——原因很简单：**它直接长在了你干活的路径上**。

### 核心实测亮点

- **神级功能 Quick Switch（弹窗快速切换）**：当你用资源管理器已经打开了某个深层项目文件夹，切回微信发文件或 PS 另存为时，只需按 \`Ctrl + G\`（或直接点一下已打开的文件夹窗口），保存对话框瞬间自动跳转到该目录，每天至少省下几十次重复翻目录。
- **中文拼音与首字母秒搜**：双击 \`Ctrl\` 呼出悬浮搜索条，直接输入 \`xmbg\` 就能搜出《项目报告.docx》，无需中英文输入法来回切换。
- **目录内直接键入定位**：在任意普通文件夹里不用点搜索框，直接盲打文件名拼音即可高亮锁定目标文件。
- **文件预览与快捷动作**：选中搜索结果按右方向键即可直接「复制路径」「在终端打开」或「用 VS Code 打开」。

### 优点与不足

- **优点**：中文拼音匹配精准度全平台第一梯队、Quick Switch 几乎没有完美平替、支持极速实时预览文档与图片。
- **不足**：属于闭源商业软件，模糊高级搜索、自定义网络搜索引擎与部分高阶动作需购买 Pro 买断授权；不过免费版已完整包含核心文件秒搜与弹窗切换。

### 高效使用习惯

1. 习惯在任何软件的「上传文件 / 另存为」窗口弹出时，直接按 \`Ctrl + G\` 瞬移到资源管理器当前活跃路径。
2. 善用前缀过滤器：在搜索框输入 \`doc: 合同\` 仅搜文档，输入 \`pic: 封面\` 仅搜图片。`,
    platforms: ['windows'],
    categorySlug: 'productivity',
    tags: ['Windows神器', '极速搜索', '拼音检索', '对话框增强', 'Everything搭档'],
    version: '6.3.2.88',
    sizeDisplay: 'Windows 26.4 MB（安装版 / 绿色版）',
    osRequirements: 'Windows 10 / Windows 11（64位）',
    license: '免费增值（核心搜索与对话框增强永久免费，Pro 买断）',
    pricing: 'freemium',
    pricingLabel: '基础版永久免费 · Pro 支持一次买断',
    adFree: true,
    adFreeNote: '零广告弹窗、界面遵循 Win11 现代设计',
    networkRequirement: '本地文件搜索 100% 离线运行',
    openSource: false,
    officialUrl: 'https://www.listary.com/',
    sameAs: ['https://www.listary.com/'],
    testedEnv: 'Windows 11 24H2（NTFS 2TB，微信/Chrome/Office 保存弹窗全测通过）',
    verifiedDate: '2026-11-30',
    publishedAt: '2026-11-23',
    updatedAt: '2026-11-30',
    rating: 4.8,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '每天在微信、浏览器、Office 与设计软件间高频上传和另存为文件的 Windows 职场人',
      '习惯使用中文拼音首字母快速搜索本地文档与启动程序的中文用户',
      '想要类似 macOS Spotlight / Alfred 极速启动体验的 Windows 键盘流玩家',
    ],
    skipIf: [
      '需要用复杂正则表达式批量筛选几十万个文件并导出列表（批量专业文件检索请用 Everything）',
      '坚持 100% 开源软件且不需要对话框目录跳转（开源启动器可选 PowerToys Run 或 Flow Launcher）',
    ],
    downloadChannels: [
      { label: 'Listary 官方网站', url: 'https://www.listary.com/download', channelType: 'official', note: '官方最新 v6 稳定版，内置完整简体中文' },
      { label: 'Winget 命令行安装', url: 'https://www.listary.com/download', channelType: 'winget', installCommand: 'winget install Bopsoft.Listary', note: 'Windows 终端一键安装' },
      { label: '蓝奏云纯净分流', url: 'https://app-picks.lanzoum.com/listary-demo', channelType: 'lanzou', note: '官方原版数字签名安装包', extractCode: 'lt63' },
    ],
    faqs: [
      { question: 'Listary 免费版有功能阉割严重吗？', answer: '不会。免费版已包含双击 Ctrl 极速文件搜索、中文拼音首字母匹配、启动程序以及最核心的「打开/保存弹窗一键跳转当前目录（Quick Switch）」，对 85% 的日常用户来说完全够用。' },
      { question: 'Listary 6 可以和 Everything 同时安装吗？', answer: '可以毫无冲突地共存。Everything 常驻内存仅约 30MB，负责超大批量文件的精细过滤与清理；Listary 负责日常随手双击 Ctrl 搜文件、启应用和增强保存对话框。' },
    ],
    changelog: [
      { version: '6.3.2.88', date: '2026-11-16', highlights: ['优化 Windows 11 24H2 新版多标签资源管理器的 Quick Switch 路径识别', '提升百万级文件拼音索引构建速度'] },
    ],
    alternativeSlugs: ['everything', 'raycast', 'powertoys'],
    featured: false,
    readMinutes: 4,
    recommendCount: 318,
    accentColor: '#ea580c',
    iconBadge: 'LT',
  },
  {
    id: 'cn-bcuninstaller',
    slug: 'bcuninstaller',
    siteTarget: 'cn',
    name: 'Bulk Crap Uninstaller (BCUninstaller)',
    subtitle: '开源批量彻底卸载软件与清理残留注册表利器',
    tldr: 'Bulk Crap Uninstaller（BCU）是一款 Apache-2.0 开源免费的 Windows 深度卸载工具，支持批量静默卸载、自动扫描残留文件夹与注册表，并能安全清理预装 UWP 应用。',
    summary:
      'Windows 自带卸载面板既不能批量操作，又会在 AppData 和注册表里留下大片残骸；而市面上商业卸载软件动辄高价收费或暗藏推广。BCUninstaller 开源免费、不留后门，是 Geek Uninstaller 与 Revo 之外最硬核的开源标杆。',
    bodyMarkdown: `## 批量静默卸载 + 残留深扫，彻底告别「卸不干净」

新买品牌笔记本自带一堆预装全家桶，或者装了一堆测试软件想一口气清干净时，一个个点系统「卸载 → 下一步 → 确认 → 挽留问卷」简直是折磨。**Bulk Crap Uninstaller（简称 BCU）** 专治大批量清理与顽固残留。

### 核心实测亮点

- **全自动批量静默卸载（Quiet Uninstall）**：勾选 10 个要卸载的软件，BCU 会自动调用各自的静默参数排队卸载，全程无需守在电脑前点「下一步」。
- **卸载后深度扫尾**：每卸完一批软件，自动按信心等级（Good / Questionable）列出残留的 \`Program Files\`、\`AppData\` 目录与注册表键值，默认只勾选高置信度安全项，避免误删系统关键配置。
- **全来源统一管理**：不仅识别传统 Win32 安装包，还统一列出 Windows Store (UWP) 预装应用、Steam 游戏、Scoop/Chocolatey 包以及缺失卸载器的「幽灵残留项」。
- **内置卸载前系统还原点**：执行深度清理前可一键创建 Windows 系统还原点，万一操作失误随时回滚。

### 优点与不足

- **优点**：完全开源免费无功能锁、支持绿色免安装便携版、残留置信度分级极其严谨安全、支持自定义导出已装软件清单。
- **不足**：首次启动扫描全盘软件与证书需要等待 5~10 秒，且界面信息密度偏工程化；如果你平时只是偶尔删一两个小软件，单文件 2MB 的 Geek Uninstaller 更轻快。

### 安全使用建议

1. 清理卸载残留时，请坚持**只删除标为绿色的「良好（Good）」级别项目**，不确定用途的黄色项直接跳过，安全系数拉满。
2. 强烈推荐下载 GitHub Releases 里的 **Portable 绿色便携版**，平时放在工具盘里，用完即关零后台常驻。`,
    platforms: ['windows'],
    categorySlug: 'utilities',
    tags: ['开源免费', '彻底卸载', '残留清理', '批量卸载', 'Windows神器'],
    version: '5.8.3',
    sizeDisplay: 'Windows 32.8 MB（绿色便携版 / 安装版）',
    osRequirements: 'Windows 10 / Windows 11（64位推荐）',
    license: 'Apache-2.0 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全开源免费',
    adFree: true,
    adFreeNote: '零广告、零捆绑、无付费专业版套路',
    networkRequirement: '100% 本地离线运行',
    openSource: true,
    officialUrl: 'https://www.bcuninstaller.com/',
    githubUrl: 'https://github.com/Klocman/Bulk-Crap-Uninstaller',
    sameAs: [
      'https://www.bcuninstaller.com/',
      'https://github.com/Klocman/Bulk-Crap-Uninstaller',
    ],
    testedEnv: 'Windows 11 24H2（批量卸载 12 款测试软件与预装 UWP 实测通过）',
    verifiedDate: '2026-11-29',
    publishedAt: '2026-11-21',
    updatedAt: '2026-11-29',
    rating: 4.8,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '拿到新笔记本想一口气批量清空预装软件与冗余 UWP 应用的 Windows 用户',
      '拒绝商业卸载工具（如 Revo/IObit）广告弹窗，坚持开源透明与安全还原点的运维与装机玩家',
      '需要深度清理卸载后 \`AppData\` 与注册表顽固残骸的洁癖用户',
    ],
    skipIf: [
      '使用 macOS（macOS 端开源彻底卸载神器请直接选 Pearcleaner）',
      '只想找一个几兆大小、双击秒开只删单个软件的极简小工具',
    ],
    downloadChannels: [
      { label: 'GitHub Releases 官方发布', url: 'https://github.com/Klocman/Bulk-Crap-Uninstaller/releases', channelType: 'github', note: '推荐下载 portable.zip 绿色便携版，免安装' },
      { label: 'BCUninstaller 官方网站', url: 'https://www.bcuninstaller.com/', channelType: 'official', note: '含完整中文文档与安全清理说明' },
      { label: 'Winget 命令行安装', url: 'https://www.bcuninstaller.com/', channelType: 'winget', installCommand: 'winget install Klocman.BulkCrapUninstaller', note: 'Windows 终端一键安装' },
    ],
    faqs: [
      { question: 'BCUninstaller 清理注册表残留安全吗？会不会把系统搞蓝屏？', answer: '非常稳妥。BCU 内置开源置信度评分算法，会把扫描到的残留分为「良好（高置信）」和「存疑」，默认只勾选高置信项，同时支持在清理前一键自动创建系统还原点与注册表备份。' },
      { question: '它能卸载 Windows 11 自带的 Xbox、新闻等系统内置应用吗？', answer: '可以。在左侧筛选栏勾选「显示 Windows 应用商店应用」即可列出并安全卸载大部分预装 UWP 应用（系统核心依赖组件会标红保护，防止误删）。' },
    ],
    changelog: [
      { version: '5.8.3', date: '2026-11-11', highlights: ['增强对 Windows 11 24H2 MSIX/Winget 安装包的自动识别', '优化首次扫描大型磁盘应用列表的耗时'] },
    ],
    alternativeSlugs: ['pearcleaner', 'nanazip', 'powertoys'],
    featured: false,
    readMinutes: 4,
    recommendCount: 254,
    accentColor: '#475569',
    iconBadge: 'BC',
  },
  {
    id: 'cn-bob-translate',
    slug: 'bob-translate',
    siteTarget: 'cn',
    name: 'Bob',
    subtitle: 'macOS 上体验天花板级的划词翻译与离线截图 OCR 工具',
    tldr: 'Bob 是一款原生 Swift 打造的 macOS 划词翻译与截图 OCR 工具，支持多引擎结果同屏对照、Apple Vision 本地离线识字与丰富的开源插件生态，响应速度极快。',
    summary:
      '在 Mac 上读 PDF 论文、查英文报错日志或从图片里扣代码时，切去浏览器复制粘贴既打断思路又效率低下。Bob 驻留在菜单栏，任意界面按下快捷键即可划词翻译或截图 OCR，并能把 DeepL、火山、OpenAI 与离线词典的结果同屏并列对比。',
    bodyMarkdown: `## 几乎所有 Mac 开发者与科研党的菜单栏「头号常客」

虽然网页阅读可以用**沉浸式翻译**，但一旦离开浏览器——比如在 VS Code 看源码注释、在 Preview 读 PDF 教材、或者在终端里排查英文报错，原生系统级工具 **Bob** 的不可替代性就立刻显现出来。

### 核心实测亮点

- **多服务同屏并行翻译**：一次划词（默认 \`⌥ + D\`），弹窗同时展开内置词典音标、火山/DeepL 机器翻译以及大语言模型润色解释，优劣一眼高下立判。
- **苹果 Vision 离线截图 OCR**：按 \`⌥ + S\` 框选视频字幕、扫描版 PDF 或微信截图，毫秒级离线识别中英日韩文字，还可顺手「智能分段」去掉 PDF 讨厌的强制换行符并直接翻译。
- **极其繁荣的社区插件生态**：支持安装数百款 GitHub 开源插件（\`.bobplugin\`），轻松接入 DeepSeek、Claude、OpenAI、欧路生词本同步、数学公式 LaTeX 识别等扩展能力。
- **静默截图 OCR**：按快捷键框选图片直接把文字静默放进剪贴板，连弹窗都不打扰，配合写作写代码行云流水。

### 优点与不足

- **优点**：原生 macOS 手感极佳、启动与划词响应零延迟、离线 Vision OCR 准确度极高、支持划词自动朗读与生词收藏。
- **不足**：仅限 macOS 平台；自 v1.0 起转为 Mac App Store 商业买断/订阅混合（提供买断版本），不过核心插件系统完全开放，用户自带 API 密钥成本几乎为零。

### 必调效率神技

1. **开启「OCR 自动合并换行」**：读双栏英文学术 PDF 时截图翻译，Bob 自动把断行句子拼成通顺段落再送给翻译引擎，译文质量直接提升一个档次。
2. **自定义「划词 + 截图 OCR」两套顺手热键**：推荐把划词翻译绑定为 \`⌥ + D\`，截图翻译绑定为 \`⌥ + S\`，静默 OCR 绑定为 \`⌥ + Shift + S\`。`,
    platforms: ['macos'],
    categorySlug: 'productivity',
    tags: ['macOS必备', '划词翻译', '截图OCR', '插件生态', '科研论文'],
    version: '1.12.2',
    sizeDisplay: 'macOS 29.5 MB（Universal 原生版）',
    osRequirements: 'macOS 12.0 Monterey 及以上（Apple Silicon & Intel）',
    license: '商业软件（支持一次性买断，含免费社区插件体系）',
    pricing: 'paid',
    pricingLabel: '买断制（App Store 官方版，支持自带 API）',
    adFree: true,
    adFreeNote: '零广告、极简原生菜单栏设计',
    networkRequirement: 'Apple Vision OCR 与本地词典离线可用；在线/AI 翻译需联网',
    openSource: false,
    officialUrl: 'https://bobtranslate.com/',
    githubUrl: 'https://github.com/ripperhe/Bob',
    sameAs: ['https://bobtranslate.com/', 'https://github.com/ripperhe/Bob'],
    testedEnv: 'macOS Sequoia 15.3 (Apple M3 Pro) 实测通过',
    verifiedDate: '2026-12-01',
    publishedAt: '2026-11-26',
    updatedAt: '2026-12-01',
    rating: 4.9,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '每天在终端、IDE、PDF 阅读器与文档中高频查词翻译的 macOS 开发者、学生与译者',
      '需要将扫描版图片/视频字幕一键离线 OCR 识字并自动去除 PDF 断行的科研与办公用户',
      '喜欢自带 DeepSeek / OpenAI / DeepL API 密钥、同时对比多家翻译质量的效率极客',
    ],
    skipIf: [
      '使用 Windows 或 Linux（Windows 端开源免费同类替代可关注 Pot 翻译）',
      '只需要在浏览器内看英文网页（浏览器端免费直接用沉浸式翻译即可）',
    ],
    downloadChannels: [
      { label: 'App Store 官方下载', url: 'https://apps.apple.com/cn/app/bob/id1630034110', channelType: 'appstore', note: '官方最新原生版本，完整支持 Apple Vision 与插件' },
      { label: 'Bob 中文官方网站', url: 'https://bobtranslate.com/', channelType: 'official', note: '含详细插件生态目录、API 申请教程与快捷配置指南' },
      { label: 'GitHub 开源文档与插件生态', url: 'https://github.com/ripperhe/Bob', channelType: 'github', note: '查看社区热门 .bobplugin 插件仓库' },
    ],
    video: {
      title: 'Bob macOS 划词翻译 5 分钟进阶配置：多引擎对照、PDF 智能去换行与免费插件推荐',
      description: '实机演示 Bob 在 macOS Sequoia 上的划词翻译、静默离线 OCR、学术 PDF 智能合并断行翻译，以及安装开源大模型与数学公式识别插件的完整步骤。',
      provider: 'bilibili',
      videoId: 'BV1BobTransDemo07',
      embedUrl: 'https://player.bilibili.com/player.html?bvid=BV1BobTransDemo07&high_quality=1&danmaku=0',
      watchUrl: 'https://www.bilibili.com/video/BV1BobTransDemo07',
      durationIso: 'PT5M04S',
      durationDisplay: '05:04',
      uploadDate: '2026-11-29',
      thumbnailUrl: '/images/video-poster-bob-translate.svg',
      posterAlt: 'Bob macOS 划词翻译与离线 OCR 配置视频教程封面',
      chapters: [
        { name: '权限授予与 3 个必设顺手全局快捷键', startOffset: 0, endOffset: 68, summary: '开启辅助功能与录屏权限，设置划词、截图翻译与静默 OCR 热键。' },
        { name: 'Apple Vision 离线 OCR 与 PDF 自动合并换行实战', startOffset: 68, endOffset: 152, summary: '演示在双栏英文论文中框选整段，自动修复断行并输出通顺译文。' },
        { name: '安装 .bobplugin 插件接入多引擎同屏对照', startOffset: 152, endOffset: 235, summary: '拖拽安装开源大模型翻译与生词本插件，一屏对比词典与 AI 解释。' },
        { name: '与沉浸式翻译、Shottr 的场景分工建议', startOffset: 235, endOffset: 304, summary: '避免快捷键打架，搭出最轻快的 macOS 双语工作流。' },
      ],
    },
    faqs: [
      { question: 'Bob 划词翻译在 Electron 应用（如 VS Code、Obsidian）里偶尔取词失败怎么办？', answer: '在 Bob「偏好设置 → 划词」中开启「模拟按键（⌘+C）兜底取词」即可 100% 兼容 VS Code、Obsidian 与 PDF 阅读器，同时勾选「取词后恢复原剪贴板」不污染历史记录。' },
      { question: 'Bob 的截图 OCR 会把我的私密截图上传到服务器吗？', answer: '不会。默认首选的「离线识别（系统自带 Apple Vision）」全程在 Mac 本地神经网络引擎完成计算，断网也能精准识别中英日韩文字。' },
    ],
    changelog: [
      { version: '1.12.2', date: '2026-11-19', highlights: ['新增流式大模型译文逐字输出与 Markdown 公式渲染', '优化 macOS Sequoia 录屏权限弹窗提示'] },
    ],
    alternativeSlugs: ['immersive-translate', 'shottr', 'raycast'],
    featured: true,
    readMinutes: 5,
    recommendCount: 394,
    accentColor: '#0284c7',
    iconBadge: 'BO',
    sections: ['software', 'ai'],
    aiCapabilities: ['离线 OCR 识字', '多模型聚合'],
  },
  {
    id: 'cn-maccy',
    slug: 'maccy',
    siteTarget: 'cn',
    name: 'Maccy',
    subtitle: '原生轻量、零内存负担的 macOS 开源剪贴板历史管理器',
    tldr: 'Maccy 是一款 MIT 开源免费的 macOS 原生剪贴板历史工具，仅 9MB 体积，按下 ⇧⌘C 即可秒搜并粘贴历史文本与图片，支持纯文本粘贴与密码管理器自动避让。',
    summary:
      '剪贴板历史是 Mac 用户装机最先感到的系统短板，但很多商业剪贴板工具动辄吃掉几百兆内存还要按月订阅。Maccy 用纯正原生 Swift 打造，极简到连多余动画都没有，只做一件事：让你用键盘瞬间找回之前复制过的一切。',
    bodyMarkdown: `## 像系统自带一样轻快：极简主义者的 Mac 剪贴板

相比动辄全屏大卡片特效的商业剪贴板工具，**Maccy** 走的是最克制的键盘流路线：呼出即焦点在搜索框，敲两三个字母按回车直接粘贴，全程双手不离主键盘区。

### 核心实测亮点

- **零感知内存占用**：原生 SwiftUI 重构后的 v2 版本在后台常驻内存仅约 **25~40 MB**，完全不拖慢续航。
- **默认忽略密码管理器（隐私刚需）**：原生内置排除规则，自动跳过 **Bitwarden**、1Password、钥匙串等敏感应用复制的密码，绝不把明文口令留在历史记录里。
- **一键无格式纯文本粘贴**：从网页复制带硕大字号和灰底色的文字？用 Maccy 按住 \`⌥\` 回车即可自动剥离全部富文本格式，只粘贴干净纯文本。
- **常用项置顶固定（Pin）**：把常用收件地址、邮箱、税号或命令片段按 \`⌥ + P\` 置顶并绑定数字快捷键 \`⌘ + 1~9\`，随用随取。

### 优点与不足

- **优点**：GitHub MIT 完全开源免费、安装包不到 10MB、隐私避让机制完善、支持 Homebrew 一行命令直装。
- **不足**：不支持跨设备 iCloud 云同步剪贴板历史（主打本地极简隐私）；且界面非常素雅，没有大图画廊式视觉预览。

### 推荐上手设置

1. 在偏好设置中开启「自动粘贴（Paste automatically）」并授予辅助功能权限，选中历史条目敲回车即可直接贴进当前光标位置。
2. 将历史容量设为 \`200\` 条，并把常用的微信/邮箱/地址信息 Pin 到顶部。`,
    platforms: ['macos'],
    categorySlug: 'utilities',
    tags: ['macOS必备', '开源免费', '剪贴板管理', '原生轻量', '键盘流'],
    version: '2.3.0',
    sizeDisplay: 'macOS 9.2 MB（Universal）',
    osRequirements: 'macOS 14 Sonoma 及以上（老系统可选 v1.x）',
    license: 'MIT 开源协议',
    pricing: 'open-source',
    pricingLabel: 'GitHub/Homebrew 完全开源免费',
    adFree: true,
    adFreeNote: '零广告、无遥测、自动避让密码管理器',
    networkRequirement: '100% 本地离线运行，永不上传剪贴板数据',
    openSource: true,
    officialUrl: 'https://maccy.app/',
    githubUrl: 'https://github.com/p0deje/Maccy',
    sameAs: ['https://maccy.app/', 'https://github.com/p0deje/Maccy'],
    testedEnv: 'macOS Sequoia 15.3 (Apple M3 Pro) 实测通过',
    verifiedDate: '2026-11-30',
    publishedAt: '2026-11-22',
    updatedAt: '2026-11-30',
    rating: 4.9,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '追求极致轻快、不希望装庞大套件，只想纯粹补齐 macOS 剪贴板历史的用户',
      '极度注重隐私安全，坚持剪贴板历史永不上云且自动屏蔽密码管理器的开发者',
      '习惯双手不离键盘、通过关键词模糊过滤和 \`⌘+数字\` 极速粘贴的效率控',
    ],
    skipIf: [
      '已经重度使用 Raycast 并开启了 Raycast 内置剪贴板历史（功能重叠，二选一即可）',
      '需要把剪贴板历史跨 iPhone 与多台 Mac 云端同步（跨端云剪贴板可考虑 Paste）',
    ],
    downloadChannels: [
      { label: 'Homebrew 命令行安装', url: 'https://formulae.brew.sh/cask/maccy', channelType: 'homebrew', installCommand: 'brew install --cask maccy', note: '推荐渠道，开源免费且一键更新' },
      { label: 'GitHub Releases 官方构建', url: 'https://github.com/p0deje/Maccy/releases', channelType: 'github', note: '免费下载已签名 Universal 压缩包' },
      { label: 'Maccy 官方网站', url: 'https://maccy.app/', channelType: 'official', note: '也可选择在 App Store 付费购买以赞助开源作者' },
    ],
    faqs: [
      { question: '为什么 App Store 上 Maccy 要收费，而 GitHub 和 Homebrew 免费？', answer: 'Maccy 采用经典的独立开源赞助模式：完整源码与官方编译版在 GitHub Releases 和 Homebrew 上永久免费且功能 100% 一致；App Store 付费版纯粹面向愿意赞助作者或偏好商店自动更新的用户。' },
      { question: 'Maccy 会记录我在 Bitwarden 或 1Password 里复制的密码吗？', answer: '默认不会。Maccy 遵守 macOS 剪贴板敏感标记协议（org.nspasteboard.ConcealedType）并内置主流密码管理器黑名单，复制密码时自动跳过记录。' },
    ],
    changelog: [
      { version: '2.3.0', date: '2026-11-15', highlights: ['基于原生 SwiftUI 重构完成，搜索渲染更流畅', '优化高分辨率截屏缩略图预览内存回收'] },
    ],
    alternativeSlugs: ['raycast', 'rectangle', 'stats-macos'],
    featured: false,
    readMinutes: 3,
    recommendCount: 289,
    accentColor: '#334155',
    iconBadge: 'MC',
  },
  {
    id: 'cn-stats-macos',
    slug: 'stats-macos',
    siteTarget: 'cn',
    name: 'Stats',
    subtitle: '开源免费的 macOS 菜单栏 CPU/内存/网速/电池硬件监控组件',
    tldr: 'Stats 是一款 MIT 开源免费的 macOS 菜单栏系统监控工具，实时展示 CPU 负载、内存压力、上下行网速、Apple 芯片温度与电池健康度，是收费 iStat Menus 的最佳开源平替。',
    summary:
      '想知道后台哪个进程在偷偷吃满 M 芯片 CPU、当前下载到底跑了多少 MB/s、或者外接充电器实际功率是多少瓦？以前大家只能花钱买 iStat Menus，现在完全开源免费、支持中文且持续高频更新的 Stats 已经足以全面胜任。',
    bodyMarkdown: `## 告别付费监控订阅：把 Mac 硬件状态优雅收进菜单栏

对于经常跑本地模型、编译大型项目或剪辑 4K 视频的 Mac 用户来说，系统自带的「活动监视器」藏得太深。**Stats** 把最关键的硬件指标做成高度可定制的紧凑小组件，直接嵌进顶部菜单栏，一眼看穿整机健康状态。

### 核心实测亮点

- **全维度原生 Apple Silicon 传感器支持**：精准读取 M1/M2/M3/M4 芯片性能核与能效核独立占用、内存压缩/交换区（Swap）使用量、GPU 负载、磁盘读写与充电功率（瓦特数）。
- **模块化自由拼装**：支持 CPU、GPU、内存、磁盘、网络、电池、传感器与蓝牙电量 8 大模块独立开关，还能把多个数值堆叠成双行迷你显示，专为刘海屏 MacBook 省下宝贵菜单栏空间。
- **点击展开详情面板**：点一下菜单栏里的网速或内存图标，立刻弹出 Top 5 耗资源进程、公网/内网 IP、电池循环次数与实时折线图。

### 优点与不足

- **优点**：MIT 协议完全开源免费、完整简体中文界面、针对 M 系列芯片持续更新适配、支持导出备份个人菜单栏配置。
- **不足**：如果开启全部 8 个模块并把刷新频率调到 0.5 秒，会略微增加后台唤醒耗电；日常建议只保留「CPU + 内存 + 网速 + 电池」四项，刷新间隔保持 1~2 秒。

### 刘海屏 MacBook 省空间配置建议

1. 网络模块选择「双向紧凑数字（Label + 箭头）」并勾选「无流量时隐藏或仅显示数值」，宽度不到 45px。
2. 电池模块点击展开即可直接查看当前电源适配器握手功率（如 65W / 100W PD 快充是否正常触发），排错充电线极实用。`,
    platforms: ['macos'],
    categorySlug: 'utilities',
    tags: ['macOS必备', '开源免费', '硬件监控', 'iStat平替', '菜单栏工具'],
    version: '2.11.24',
    sizeDisplay: 'macOS 15.6 MB（Universal DMG）',
    osRequirements: 'macOS 11 Big Sur 及以上（完美支持 Apple Silicon）',
    license: 'MIT 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全开源免费',
    adFree: true,
    adFreeNote: '零广告、无商业推销、纯本地读取系统传感器',
    networkRequirement: '硬件监控 100% 离线运行（查询公网 IP 时按需联网）',
    openSource: true,
    officialUrl: 'https://github.com/exelban/stats',
    githubUrl: 'https://github.com/exelban/stats',
    sameAs: ['https://github.com/exelban/stats'],
    testedEnv: 'macOS Sequoia 15.3 (Apple M3 Pro 14" 刘海屏) 实测通过',
    verifiedDate: '2026-11-30',
    publishedAt: '2026-11-22',
    updatedAt: '2026-11-30',
    rating: 4.9,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '想在菜单栏实时掌握网速、内存 Swap、芯片温度与 PD 充电功率的 Mac 用户',
      '不想为老牌监控工具 iStat Menus 付费升级，偏好开源免费方案的开发者',
      '同时关注蓝牙耳机/键盘剩余电量的 MacBook 移动办公族',
    ],
    skipIf: [
      '使用 Windows 系统（Windows 端开源免费任务栏监控请选 TrafficMonitor）',
      '菜单栏极度拥挤且从不关心后台资源与实时网速的轻度用户',
    ],
    downloadChannels: [
      { label: 'GitHub Releases 官方 DMG', url: 'https://github.com/exelban/stats/releases', channelType: 'github', note: '官方签名通用安装包，更新最快' },
      { label: 'Homebrew 命令行安装', url: 'https://formulae.brew.sh/cask/stats', channelType: 'homebrew', installCommand: 'brew install --cask stats', note: '终端一行命令安装并跟随 brew 升级' },
      { label: '蓝奏云国内分流', url: 'https://app-picks.lanzoum.com/stats-macos-demo', channelType: 'lanzou', note: '15.6MB 原版签名 DMG 直下', extractCode: 'st21' },
    ],
    faqs: [
      { question: 'Stats 长期挂在菜单栏会很费电吗？', answer: '默认配置下能耗极低。只要将刷新间隔保持在 1~2 秒并关闭不需要的磁盘与风扇轮询模块，全天额外耗电几乎可以忽略不计（< 1%）。' },
      { question: '为什么我的 M 系列芯片 Mac 上看不到风扇转速？', answer: 'MacBook Air 采用无风扇被动散热设计，自然没有风扇传感器；MacBook Pro / Mac Studio 等带风扇机型在「传感器」模块开启后即可正常显示实时 RPM 转速。' },
    ],
    changelog: [
      { version: '2.11.24', date: '2026-11-18', highlights: ['完整适配 Apple M4 系列芯片温度与能耗传感器', '新增菜单栏多模块合并单图标紧凑视图'] },
    ],
    alternativeSlugs: ['trafficmonitor', 'pearcleaner', 'maccy'],
    featured: false,
    readMinutes: 3,
    recommendCount: 307,
    accentColor: '#059669',
    iconBadge: 'SM',
  },
  {
    id: 'cn-obtainium',
    slug: 'obtainium',
    siteTarget: 'cn',
    name: 'Obtainium',
    subtitle: '直接追踪 GitHub Releases 自动更新开源安卓 APK 的神器',
    tldr: 'Obtainium 是一款 GPL-3.0 开源免费的 Android 应用更新管理工具，直接订阅开发者 GitHub/GitLab/F-Droid 官方发布页，零中间商一键拉取并自动更新最新纯净 APK。',
    summary:
      '开源安卓软件（如 LocalSend、Legado、Seal、Aves、2FAS）往往在 GitHub 发布最快，但手动隔三差五进仓库翻 Releases 既麻烦又容易下错架构包。Obtainium 让你直接贴上仓库网址，从此像应用商店一样一键检查与更新。',
    bodyMarkdown: `## 不经第三方搬运，直接从开发者源头追更纯净 APK

很多国内安卓用户既没有完整的 Google Play 环境，又担心第三方搬运下载站篡改签名或延迟几个版本；即便是极客最爱的 F-Droid，因为需要等待重新编译打包，往往比作者 GitHub Releases 慢上几天到几周。**Obtainium** 彻底绕过所有中间商店——直接对接源码发布源头。

### 核心实测亮点

- **粘贴链接即订阅**：把 \`github.com/localsend/localsend\` 或 \`github.com/gedoor/legado\` 贴进 Obtainium，它自动解析最新版本、发布日志与适配你手机 CPU 的 \`arm64-v8a\` APK，一键安装。
- **后台定时追更提醒**：可设定每 6 小时或仅 Wi-Fi 环境下静默检查更新，作者刚发新版，通知栏第一时间送达更新日志。
- **配合 Shizuku 实现静默免点确认更新**：搭配安卓神级权限工具 Shizuku 后，点击「全部更新」即可后台自动完成下载、校验签名与无缝覆盖安装，体验直逼原生应用商店。
- **JSON 清单导入导出**：换新手机时把整个开源软件订阅清单导成一份 JSON，新机导入后一键批量装回全部心爱 App。

### 优点与不足

- **优点**：完全绕过商店抽成与审核延迟、100% 保证官方原版签名一致、支持 GitHub/GitLab/Codeberg/F-Droid/APKMirror 等十余种源。
- **不足**：首次配置多 APK 仓库（如同时提供 debug/universal/arm64 多个包）时偶尔需要用简单正则筛选文件名，且频繁批量检查几十个 GitHub 仓库建议填入免费 GitHub Personal Access Token 避免触发 API 限流。

### 避坑与提速技巧

1. 在「设置 → 源特定配置」中填入只读的 **GitHub Token**（无需勾选任何敏感权限），API 每小时请求额度瞬间从 60 次提升到 5000 次。
2. 善用社区整理的 **App Configurations** 一键导入模板，热门开源软件的 APK 过滤规则直接抄作业。`,
    platforms: ['android'],
    categorySlug: 'utilities',
    tags: ['Android神器', '开源免费', 'GitHub追更', 'APK更新', 'F-Droid搭档'],
    version: '1.1.38',
    sizeDisplay: 'Android 24.5 MB（arm64 APK）',
    osRequirements: 'Android 8.0 及以上（可选配 Shizuku 实现静默更新）',
    license: 'GPL-3.0 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全开源免费',
    adFree: true,
    adFreeNote: '零广告、无商业推荐流、纯本地直连源站',
    networkRequirement: '检查更新与拉取官方 APK 时需联网',
    openSource: true,
    officialUrl: 'https://obtainium.imranr.dev/',
    githubUrl: 'https://github.com/ImranR98/Obtainium',
    sameAs: ['https://obtainium.imranr.dev/', 'https://github.com/ImranR98/Obtainium'],
    testedEnv: 'Android 15（小米 15 + Shizuku 无线调试静默更新实测通过）',
    verifiedDate: '2026-12-01',
    publishedAt: '2026-11-25',
    updatedAt: '2026-12-01',
    rating: 4.9,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '在手机上安装了大量 GitHub 开源应用（如 LocalSend、Seal、Legado、Aves），厌倦手动逐个下载更新的安卓用户',
      '使用无 GMS 国行安卓机或类原生 ROM，希望第一时间获取开发者原版签名 APK 的折腾玩家',
      '经常帮家人或自己换机，希望一份配置文件一键还原全部纯净软件清单的极客',
    ],
    skipIf: [
      '手机里几乎只用国内主流商业大厂 App（大厂闭源 App 请直接走手机自带商店）',
      '不愿接触 GitHub 网址或正则筛选规则的纯小白用户（小白开源入门优先选 F-Droid / Droid-ify）',
    ],
    downloadChannels: [
      { label: 'GitHub Releases 官方 APK', url: 'https://github.com/ImranR98/Obtainium/releases', channelType: 'github', note: '现代安卓手机优先下载 arm64-v8a 版本' },
      { label: 'Obtainium 官方网站', url: 'https://obtainium.imranr.dev/', channelType: 'official', note: '含一键导入社区热门软件规则库' },
      { label: '蓝奏云纯净 APK 分流', url: 'https://app-picks.lanzoum.com/obtainium-demo', channelType: 'lanzou', note: '原版签名一致，下载后可用 Obtainium 自己追更自己', extractCode: 'ot11' },
    ],
    video: {
      title: 'Obtainium 4 分钟玩转指南：直追 GitHub 开源 APK、突破 API 限流与 Shizuku 静默更新',
      description: '手把手演示如何用 Obtainium 统一管理 LocalSend、Seal、阅读 Legado 等开源安卓神器，解决 GitHub 限流报错，并用 Shizuku 实现像应用商店一样的静默后台一键更新。',
      provider: 'bilibili',
      videoId: 'BV1ObtainiumDemo08',
      embedUrl: 'https://player.bilibili.com/player.html?bvid=BV1ObtainiumDemo08&high_quality=1&danmaku=0',
      watchUrl: 'https://www.bilibili.com/video/BV1ObtainiumDemo08',
      durationIso: 'PT4M36S',
      durationDisplay: '04:36',
      uploadDate: '2026-11-30',
      thumbnailUrl: '/images/video-poster-obtainium.svg',
      posterAlt: 'Obtainium 追踪 GitHub Releases 自动更新安卓 APK 视频教程封面',
      chapters: [
        { name: '安装 Obtainium 并添加第一个 GitHub 开源项目', startOffset: 0, endOffset: 72, summary: '演示粘贴 LocalSend 仓库地址自动识别 arm64-v8a 最新安装包。' },
        { name: '解决 403 限流：30 秒配置只读 GitHub Token', startOffset: 72, endOffset: 145, summary: '将每小时检查额度提升至 5000 次，批量订阅 30+ 开源应用无压力。' },
        { name: '多包仓库如何精准筛选正式版与架构', startOffset: 145, endOffset: 210, summary: '演示排除 pre-release 预览版与自动锁定 arm64 正则技巧。' },
        { name: '导出 JSON 换机清单与 Shizuku 静默更新', startOffset: 210, endOffset: 276, summary: '开启 Shizuku 授权后一键批量后台更新全部开源应用。' },
      ],
    },
    faqs: [
      { question: 'Obtainium 下载的 APK 安全吗？会不会被中间人篡改？', answer: '非常安全。Obtainium 不经过任何第三方转存服务器，直接从开发者官方 GitHub/GitLab 仓库拉取安装包，且 Android 系统在覆盖安装时会强制校验 APK 签名是否与原版一致。' },
      { question: 'Obtainium 能更新它自己吗？', answer: '可以！只需把 Obtainium 自己的 GitHub 仓库地址也添加到应用列表里，以后它就能自动检测并推送自身的版本更新。' },
    ],
    changelog: [
      { version: '1.1.38', date: '2026-11-21', highlights: ['优化 Android 15 后台静默更新兼容性', '改进 GitHub Releases 多架构 APK 自动匹配准确率'] },
    ],
    alternativeSlugs: ['seal', 'breezy-weather', 'legado'],
    featured: true,
    readMinutes: 4,
    recommendCount: 348,
    accentColor: '#6d28d9',
    iconBadge: 'OT',
  },
  {
    id: 'cn-breezy-weather',
    slug: 'breezy-weather',
    siteTarget: 'cn',
    name: 'Breezy Weather',
    subtitle: '开源零广告、Material You 高颜值与精准预报的安卓天气应用',
    tldr: 'Breezy Weather 是一款 LGPL-3.0 开源免费的 Android 天气应用，采用灵动 Material You 设计与 3D 实时天气动效，零开屏广告、支持自由切换多国高精度气象源与丰富桌面小组件。',
    summary:
      '如今不少商业天气 App 把首页塞满了信息流新闻、借款广告和假预警弹窗。由经典开源项目「几何天气」演化而来的 Breezy Weather 把纯粹、美观与专业气象数据重新带回安卓手机，打开就能在 2 秒内看清降雨趋势与空气质量。',
    bodyMarkdown: `## 让安卓天气回归纯净：零广告、高颜值、多气象源自由选

如果你曾怀念早年纯粹优雅的「几何天气」，那么由全球开源社区接力维护并全面现代化的 **Breezy Weather** 就是它的精神正统续作。没有开屏摇一摇跳转，没有养生小视频，只有清爽顺滑的动态天空与扎实的气象图表。

### 核心实测亮点

- **顶级 Material You 视觉与物理动效**：随昼夜晴雨自动变化的优雅动画背景，支持动态莫奈取色，滑动查看逐小时温度、降水概率、紫外线指数与风速曲线极其顺滑。
- **多权威气象数据源自由切换**：内置中国气象局（中国天气）、Open-Meteo、AccuWeather、彩云天气（支持自带免费额度 API）等数十个全球与本地数据源，哪家在你所在城市准就切哪家。
- **高定制化桌面小组件（Widgets）**：提供极简时钟天气、五日趋势条、逐小时降水柱状图、空气质量胶囊等十余款无广告小组件，彻底美化安卓主屏。
- **精准过敏原与极端天气预警**：展示 PM2.5 / AQI 细分污染物、花粉浓度以及官方极端暴雨大风预警通知。

### 优点与不足

- **优点**：完全开源免费无广告、桌面小组件颜值全安卓第一梯队、内存与电量控制克制、支持通过 Obtainium 直接追更。
- **不足**：国内部分高精度分钟级雷达降水源（如彩云天气）需要自行去开放平台申请免费个人 Key 填入；开箱默认推荐先切换为 **Open-Meteo** 或中国气象数据即可稳定直连。

### 装完推荐调优 2 步

1. 进入「设置 → 天气数据源」，中国大陆地区建议主数据源设为 **中国气象** 或 **Open-Meteo**，空气质量选对应国内源，直连响应快且无需代理。
2. 长按手机桌面添加「Material You 简洁时钟天气」小组件，背景透明度调至 0% 融入壁纸，观感堪比 Pixel 原生桌面。`,
    platforms: ['android'],
    categorySlug: 'utilities',
    tags: ['Android必备', '开源免费', '天气应用', 'Material You', '零广告'],
    version: '5.2.9',
    sizeDisplay: 'Android 21.3 MB（APK）',
    osRequirements: 'Android 7.0 及以上',
    license: 'LGPL-3.0 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全开源免费 · 零内购',
    adFree: true,
    adFreeNote: '零开屏广告、零信息流资讯、无后台隐私收集',
    networkRequirement: '刷新气象数据需联网（已刷新数据支持离线缓存查看）',
    openSource: true,
    officialUrl: 'https://github.com/breezy-weather/breezy-weather',
    githubUrl: 'https://github.com/breezy-weather/breezy-weather',
    sameAs: ['https://github.com/breezy-weather/breezy-weather'],
    testedEnv: 'Android 15（小米 15，中国气象 + Open-Meteo 双源实测通过）',
    verifiedDate: '2026-11-30',
    publishedAt: '2026-11-23',
    updatedAt: '2026-11-30',
    rating: 4.9,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '受够了国产商业天气软件开屏摇一摇广告与垃圾新闻推送的安卓用户',
      '注重桌面美学，想要高颜值 Material You 透明时钟天气小组件的极简玩家',
      '经常跨城出差，希望根据不同地区自由切换最准气象数据源的实用派',
    ],
    skipIf: [
      '使用 iPhone（Breezy Weather 仅支持 Android）',
      '强依赖国内商业天气软件自带的语音播报与社区实景打卡功能',
    ],
    downloadChannels: [
      { label: 'GitHub Releases 官方 APK', url: 'https://github.com/breezy-weather/breezy-weather/releases', channelType: 'github', note: '推荐使用 Standard 完整数据源版本（arm64-v8a）' },
      { label: 'F-Droid / IzzyOnDroid 开源商店', url: 'https://apt.izzysoft.de/fdroid/index/apk/org.breezyweather', channelType: 'fdroid', note: '开源社区自动构建，也支持用 Obtainium 一键追更' },
      { label: '蓝奏云纯净 APK 分流', url: 'https://app-picks.lanzoum.com/breezy-weather-demo', channelType: 'lanzou', note: '21.3MB 原版官方签名直下', extractCode: 'bz52' },
    ],
    faqs: [
      { question: 'Breezy Weather 在国内不挂代理能正常更新天气和定位吗？', answer: '完全可以。定位模式可直接在设置里切换为「Android 原生定位」或手动添加城市；数据源选择「中国气象」或「Open-Meteo」即可在国内宽带和流量下秒级直连刷新。' },
      { question: 'GitHub 下载页面里的 Standard 版和 F-Droid 版有什么区别？', answer: '两者均完全开源免费无广告，区别在于 Standard 版内置了更多第三方天气接口支持（包括中国气象与部分商业 API 适配器），而 F-Droid 精简版仅保留 100% 开放许可的气象源。国内用户优先推荐 Standard 版。' },
    ],
    changelog: [
      { version: '5.2.9', date: '2026-11-17', highlights: ['新增 Android 15 动态取色小组件圆角适配', '提升极端天气预警通知的本地化中文文案准确率'] },
    ],
    alternativeSlugs: ['obtainium', 'aves', 'seal'],
    featured: false,
    readMinutes: 3,
    recommendCount: 279,
    accentColor: '#0284c7',
    iconBadge: 'BZ',
  },
  ...CN_AI_APPS,
  ...CN_EXTENSION_APPS,
];

export const CN_TOPICS: TopicCollection[] = [
  {
    slug: 'ai-local-stack',
    siteTarget: 'cn',
    title: '2026 本地离线 AI 大模型与开源多模型全家桶清单',
    tldr: '精选 10 款零广告、隐私优先的桌面与浏览器 AI 工具，涵盖 Ollama / LM Studio 本地推理、Cherry Studio 多模型聚合、Buzz 语音转字幕与 Upscayl 图像超分。',
    description:
      '告别反复订阅多个封闭会员与数据上传焦虑。这套开源与本地优先 AI 工具栈帮你用自有硬件或按量 API 打造全天候私有 AI 生产力工作站。',
    badge: 'AI 专题',
    updatedAt: '2026-12-01',
    appSlugs: [
      'cherry-studio',
      'ollama',
      'lm-studio',
      'chatwise',
      'open-webui',
      'pot-app',
      'buzz-whisper',
      'upscayl',
      'page-assist',
      'zed-editor',
    ],
    editorNote: '全部实机验证支持 DeepSeek / Qwen / Claude / 本地 Ollama 生态，附官方直链与 Winget/Homebrew 命令。',
  },
  {
    slug: 'browser-essential-extensions',
    siteTarget: 'cn',
    title: '2026 浏览器必装 12 款纯净开源扩展插件（Chrome / Edge / Firefox）',
    tldr: '拒绝流氓注入与隐私窃取！覆盖 uBlock Origin 广告拦截、暴力猴脚本、沉浸式翻译、SingleFile 网页归档、Bitwarden 密码填充与 Vimium C 全键盘操控。',
    description:
      '浏览器是现代人停留时间最长的软件。这 12 款经过长期开源审计的轻量扩展，让你的每一次上网、查资料、看视频与写代码都干净高效。',
    badge: '插件精选',
    updatedAt: '2026-12-01',
    appSlugs: [
      'ublock-origin',
      'violentmonkey',
      'immersive-translate',
      'bitwarden',
      'singlefile',
      'dark-reader',
      'vimium-c',
      'sponsorblock',
      'clearurls',
      'saladict',
      'rsshub-radar',
      'refined-github',
    ],
    editorNote: '优先提供 Microsoft Edge 商店国内直连源、Firefox Add-ons 与 GitHub Releases 离线包。',
  },
  {
    slug: 'zhuangji-bibei',
    siteTarget: 'cn',
    title: '2026 全平台装机必备免费神器清单（零广告实测版）',
    tldr: '每一台新 Windows / macOS / Linux 电脑与手机最值得第一时间安装的 8 款纯净效率软件，全部真机验证，拒绝全家桶与弹窗广告。',
    description:
      '重装系统或换新设备时，最怕被搜索引擎前排的「高速下载器」坑进广告全家桶。这份精选合集覆盖局域网传文件、微软官方效率套件、截图标注、本地秒搜、原生解压、菜单栏硬件监控与密码安全等刚需场景。',
    badge: '装机必备',
    updatedAt: '2026-12-01',
    appSlugs: [
      'localsend',
      'powertoys',
      'snipaste',
      'everything',
      'nanazip',
      'pearcleaner',
      'stats-macos',
      'bitwarden',
    ],
    editorNote: '全部提供官方直链、命令行安装或国内网盘纯净分流，附带开源协议说明。',
  },
  {
    slug: 'kaiyuan-wu-guanggao',
    siteTarget: 'cn',
    title: '完全开源无广告的跨平台精选软件（含 Linux / Android）',
    tldr: '代码公开可审计、零商业广告、不强迫登录账号的开源实用软件合集，覆盖传文件、密码管理、两步验证、截图录屏、GitHub 追更、剪贴板与纯净阅读。',
    description:
      '开源软件不仅意味着永久免费，更意味着隐私透明与社区持续演进。我们筛选了日常上手门槛低、界面美观且稳定维护的高口碑开源项目。',
    badge: '开源精选',
    updatedAt: '2026-12-01',
    appSlugs: [
      'localsend',
      'bitwarden',
      '2fas-auth',
      'sharex',
      'kde-connect',
      'iina',
      'maccy',
      'obtainium',
      'flameshot',
      'legado',
    ],
    editorNote: '所有收录项目均附带 GitHub 开源仓库与协议说明。',
  },
  {
    slug: 'ios-macos-ecosystem',
    siteTarget: 'cn',
    title: '苹果生态 iOS + macOS 高口碑独立软件严选',
    tldr: '严选 10 款为 iPhone、iPad 与 Mac 深度打磨的独立效率、阅读与影音工具，覆盖稍后阅读、极速速记、划词翻译 OCR、网盘海报墙、剪贴板与残留卸载。',
    description:
      '充分利用苹果芯片硬解、Apple Vision 离线 OCR 与 SwiftUI 原生手感，让日常阅读、写作与桌面工作流彻底告别订阅膨胀。',
    badge: '苹果严选',
    updatedAt: '2026-12-01',
    appSlugs: [
      'goodlinks',
      'drafts',
      'bob-translate',
      'vidhub',
      'immersive-translate',
      'shottr',
      'maccy',
      'stats-macos',
      'pearcleaner',
      'rectangle',
    ],
    editorNote: '每一款均在 iOS 18.3 与 macOS Sequoia 15.3 上实机验证。',
  },
  {
    slug: 'windows-android-power-users',
    siteTarget: 'cn',
    title: 'Windows + Android 效率进阶与开源替代清单',
    tldr: '专为重度 Windows 办公开发与纯净 Android 玩机党整理的 8 款硬核工具，一站式解决窗口分屏、GIF 录屏、弹窗瞬移、彻底卸载、GitHub APK 追更与无广告天气。',
    description:
      '把系统自带短板与商业软件的广告弹窗全部换成开源或极简原生替代品，让日常文件操作、两步验证与手机应用更新都顺滑可控。',
    badge: '极客进阶',
    updatedAt: '2026-12-01',
    appSlugs: [
      'powertoys',
      'sharex',
      'listary',
      'bcuninstaller',
      'obtainium',
      'breezy-weather',
      '2fas-auth',
      'everything',
    ],
    editorNote: 'Windows 工具均附 Winget 命令行直装，Android 开源应用均支持 Obtainium 自动追更。',
  },
];
