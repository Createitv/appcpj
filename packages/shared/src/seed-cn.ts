import type { Category, SoftwareApp, TopicCollection } from './schemas.js';

export const CN_CATEGORIES: Category[] = [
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
    reviewAuthor: '林澈 · 小众严选编辑部',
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
    reviewAuthor: '林澈 · 小众严选编辑部',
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
    reviewAuthor: '林澈 · 小众严选编辑部',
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
    alternativeSlugs: ['obsidian', 'raycast', 'swiftgram'],
    featured: true,
    readMinutes: 4,
    recommendCount: 389,
    accentColor: '#e11d48',
    iconBadge: 'IT',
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
    reviewAuthor: '林澈 · 小众严选编辑部',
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
    alternativeSlugs: ['obsidian', 'legado'],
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
    reviewAuthor: '林澈 · 小众严选编辑部',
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
    reviewAuthor: '林澈 · 小众严选编辑部',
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
    alternativeSlugs: ['shottr', 'flameshot', 'localsend'],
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
    reviewAuthor: '林澈 · 小众严选编辑部',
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
    alternativeSlugs: ['nanazip', 'trafficmonitor', 'snipaste'],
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
    reviewAuthor: '林澈 · 小众严选编辑部',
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
    reviewAuthor: '林澈 · 小众严选编辑部',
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
    alternativeSlugs: ['everything', 'nanazip', 'snipaste'],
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
    reviewAuthor: '林澈 · 小众严选编辑部',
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
    reviewAuthor: '林澈 · 小众严选编辑部',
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
    alternativeSlugs: ['rectangle', 'shottr', 'localsend'],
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
    reviewAuthor: '林澈 · 小众严选编辑部',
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
    reviewAuthor: '林澈 · 小众严选编辑部',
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
    reviewAuthor: '林澈 · 小众严选编辑部',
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
    reviewAuthor: '林澈 · 小众严选编辑部',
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
    alternativeSlugs: ['obsidian', 'immersive-translate', 'rectangle'],
    featured: true,
    readMinutes: 4,
    recommendCount: 365,
    accentColor: '#e11d48',
    iconBadge: 'RC',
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
    reviewAuthor: '林澈 · 小众严选编辑部',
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
    reviewAuthor: '林澈 · 小众严选编辑部',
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
    reviewAuthor: '林澈 · 小众严选编辑部',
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
    alternativeSlugs: ['localsend', 'kde-connect', 'aves'],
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
    reviewAuthor: '林澈 · 小众严选编辑部',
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
    reviewAuthor: '林澈 · 小众严选编辑部',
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
    reviewAuthor: '林澈 · 小众严选编辑部',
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
    alternativeSlugs: ['obsidian', 'localsend'],
    featured: true,
    readMinutes: 4,
    recommendCount: 412,
    accentColor: '#175ddc',
    iconBadge: 'BW',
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
    reviewAuthor: '林澈 · 小众严选编辑部',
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
    alternativeSlugs: ['snipaste', 'shottr', 'kde-connect'],
    featured: false,
    readMinutes: 3,
    recommendCount: 231,
    accentColor: '#9333ea',
    iconBadge: 'FS',
  },
];

export const CN_TOPICS: TopicCollection[] = [
  {
    slug: 'zhuangji-bibei',
    siteTarget: 'cn',
    title: '2026 全平台装机必备免费神器清单（零广告实测版）',
    tldr: '每一台新 Windows / macOS / Linux 电脑与手机最值得第一时间安装的 6 款纯净效率软件，全部真机验证，拒绝全家桶与弹窗广告。',
    description:
      '重装系统或换新设备时，最怕被搜索引擎前排的「高速下载器」坑进广告全家桶。这份精选合集覆盖局域网传文件、截图标注、本地秒搜、原生解压、高清解码播放与密码安全六大刚需场景。',
    badge: '装机必备',
    updatedAt: '2026-11-28',
    appSlugs: ['localsend', 'snipaste', 'everything', 'nanazip', 'pearcleaner', 'bitwarden'],
    editorNote: '全部提供官方直链、命令行安装或国内网盘纯净分流，附带开源协议说明。',
  },
  {
    slug: 'kaiyuan-wu-guanggao',
    siteTarget: 'cn',
    title: '完全开源无广告的跨平台精选软件（含 Linux / Android）',
    tldr: '代码公开可审计、零商业广告、不强迫登录账号的开源实用软件合集，覆盖传文件、密码管理、跨端协同、截图、卸载与纯净阅读。',
    description:
      '开源软件不仅意味着永久免费，更意味着隐私透明与社区持续演进。我们筛选了日常上手门槛低、界面美观且稳定维护的高口碑开源项目。',
    badge: '开源精选',
    updatedAt: '2026-11-27',
    appSlugs: ['localsend', 'bitwarden', 'kde-connect', 'iina', 'flameshot', 'legado'],
    editorNote: '所有收录项目均附带 GitHub 开源仓库与协议说明。',
  },
  {
    slug: 'ios-macos-ecosystem',
    siteTarget: 'cn',
    title: '苹果生态 iOS + macOS 高口碑独立软件严选',
    tldr: '严选 6 款为 iPhone、iPad 与 Mac 深度打磨的独立效率与影音工具，覆盖网盘海报墙、Safari 双语翻译、像素截图 OCR 与残留卸载。',
    description:
      '充分利用苹果芯片硬解、Apple Vision 离线 OCR 与 SwiftUI 原生手感，让日常工作与影音体验彻底告别订阅膨胀。',
    badge: '苹果严选',
    updatedAt: '2026-11-27',
    appSlugs: ['vidhub', 'immersive-translate', 'shottr', 'pearcleaner', 'rectangle', 'swiftgram'],
    editorNote: '每一款均在 iOS 18.3 与 macOS Sequoia 15.3 上实机验证。',
  },
];
