import type {
  Category,
  SeedDataset,
  SiteTarget,
  SoftwareApp,
  TopicCollection,
} from './schemas.js';

const CN_CATEGORIES: Category[] = [
  {
    slug: 'utilities',
    siteTarget: 'cn',
    name: '系统工具',
    description: '局域网传文件、截图标注、极速搜索与深度卸载等高频装机效率工具。',
    seoDescription: '精选无广告、轻量化、开源免费的系统工具，覆盖 Windows、macOS、iOS 与 Android。',
  },
  {
    slug: 'media',
    siteTarget: 'cn',
    name: '影音媒体',
    description: '本地高清视频播放、硬件解码、无损音频与轻量格式处理软件。',
    seoDescription: '高口碑无弹窗本地视频播放器与影音工具实测推荐。',
  },
  {
    slug: 'productivity',
    siteTarget: 'cn',
    name: '效率笔记',
    description: '本地优先 Markdown 知识库、双链笔记、任务管理与工作流自动化软件。',
    seoDescription: '数据归自己掌控的本地优先效率笔记与个人知识库软件精选。',
  },
  {
    slug: 'reading',
    siteTarget: 'cn',
    name: '阅读电子书',
    description: '自定义书源阅读、EPUB/PDF 深度排版与离线听书工具。',
    seoDescription: '开源纯净无广告的电子书与自定义书源阅读软件推荐。',
  },
];

const CN_APPS: SoftwareApp[] = [
  {
    id: 'cn-localsend',
    slug: 'localsend',
    siteTarget: 'cn',
    name: 'LocalSend',
    subtitle: '跨平台局域网免流量传文件神器（开源版隔空投送）',
    tldr: 'LocalSend 是一款开源免费、无需联网的跨平台局域网文件传输工具，支持 Windows、macOS、iOS 与 Android 互传原画质文件，无速度限制且零广告。',
    summary:
      '如果你受够了微信传图压缩画质、网盘限速以及不同系统之间无法使用 AirDrop 的痛点，LocalSend 是目前最稳妥的开源平替。只要设备在同一个 Wi-Fi 或热点下，打开即发现，支持文件夹批量互传与剪贴板文本直发。',
    bodyMarkdown: `## 为什么推荐 LocalSend？

日常在 Windows 电脑、MacBook 与 iPhone / Android 手机之间传大体积视频或原图时，微信不仅限制单文件大小还会强制压缩画质，而传统网盘又要绕道云端上下行。**LocalSend** 基于开源 REST API 与局域网 TLS 加密直连，完全不经过任何第三方服务器。

### 核心实测亮点

- **全平台通吃**：官方原生打包 Windows、macOS、Linux、iOS、Android 五端客户端，接口完全一致。
- **满速局域网直传**：实测千兆 Wi-Fi 6 环境下传输 4.2GB 4K 素材，稳定跑满 **65~88 MB/s**，无需登录账号。
- **网页端临时接收**：对方手机没装 App？打开「通过链接分享」生成局域网地址，浏览器扫码即可下载。
- **自动保存与收藏设备**：开启快速保存后，常用主力机之间传文件无需每次手动点确认。

### 上手配置建议

1. 首次在 Windows 打开时，务必在防火墙弹窗勾选**专用网络**与**公用网络**放行（默认端口 \`53317\`）。
2. 如在公司复杂多网段 Wi-Fi 下发现不了设备，可在发送页点击「哈希 / IP 地址」手动输入目标设备的局域网末段数字直连。`,
    platforms: ['windows', 'macos', 'ios', 'android'],
    categorySlug: 'utilities',
    tags: ['开源免费', '局域网传输', 'AirDrop平替', '无广告', '跨平台'],
    version: '1.17.0',
    sizeDisplay: 'Windows 24.6 MB / macOS 38.2 MB / Android 21.4 MB',
    osRequirements: 'Windows 10/11、macOS 12+、iOS 13+、Android 7.0+',
    license: 'MIT 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全免费 · 开源无内购',
    adFree: true,
    adFreeNote: '零广告、无追踪 SDK、无账号登录',
    networkRequirement: '纯局域网离线运行（仅需同一 Wi-Fi 或手机热点）',
    openSource: true,
    officialUrl: 'https://localsend.org/zh-CN',
    githubUrl: 'https://github.com/localsend/localsend',
    sameAs: [
      'https://localsend.org/zh-CN',
      'https://github.com/localsend/localsend',
      'https://en.wikipedia.org/wiki/LocalSend',
    ],
    testedEnv: 'Windows 11 24H2 + macOS Sequoia 15.3 + iOS 18.3 实测通过',
    verifiedDate: '2026-11-28',
    publishedAt: '2026-09-10',
    updatedAt: '2026-11-28',
    rating: 4.9,
    reviewAuthor: '林澈 · 小众严选编辑部',
    bestFor: [
      '同时使用 Windows、Mac、iPhone 与安卓手机的多设备用户',
      '经常互传 4K 原视频、RAW 照片或大体积压缩包的创作者',
      '重视隐私安全、不愿文件经过云端服务器的办公与内网场景',
    ],
    skipIf: [
      '需要跨城市远程异地传文件（LocalSend 仅支持同一局域网）',
      '需要长期云端多端实时双向增量同步（建议改用 Syncthing 或网盘）',
    ],
    downloadChannels: [
      {
        label: '官方网站直链',
        url: 'https://localsend.org/zh-CN/download',
        channelType: 'official',
        note: '全平台最新版，自动识别当前系统',
      },
      {
        label: 'GitHub Releases 开源发布页',
        url: 'https://github.com/localsend/localsend/releases',
        channelType: 'github',
        note: '含 Windows Portable 绿色免安装版与 SHA256 校验值',
      },
      {
        label: '夸克网盘高速分流',
        url: 'https://pan.quark.cn/s/app-picks-localsend-demo',
        channelType: 'quark',
        note: '国内高速镜像（含 Win 绿色版 + Android APK）',
        extractCode: 'ap26',
      },
      {
        label: '蓝奏云轻量直下',
        url: 'https://app-picks.lanzoum.com/localsend-demo',
        channelType: 'lanzou',
        note: '适合单文件免登录快速下载',
        extractCode: 'ls17',
      },
    ],
    video: {
      title: 'LocalSend 3 分钟上手：Windows、Mac 与 iPhone 满速互传配置教程',
      description:
        '演示 LocalSend 多端安装、Windows 防火墙放行、自动保存免确认以及找不到设备时的手动 IP 直连排错方法。',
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
        {
          name: '下载绿色版与首次防火墙放行',
          startOffset: 0,
          endOffset: 55,
          summary: '演示在 Windows 11 首次启动时放行 53317 端口，避免局域网互相搜不到设备。',
        },
        {
          name: '电脑与 iPhone 原画质批量传图实测',
          startOffset: 55,
          endOffset: 125,
          summary: '实测 200 张 HEIC 照片与 2GB 4K 视频直传，速度稳定突破 75 MB/s。',
        },
        {
          name: '开启快速保存与网页扫码接收模式',
          startOffset: 125,
          endOffset: 175,
          summary: '针对未安装客户端的临时设备，通过浏览器扫码一键下载局域网文件。',
        },
        {
          name: '公司隔离 Wi-Fi 搜不到设备排错指南',
          startOffset: 175,
          endOffset: 222,
          summary: '排查 AP 隔离与 VPN 虚拟网卡冲突，以及通过局域网 IP 末段直连的应急技巧。',
        },
      ],
    },
    faqs: [
      {
        question: 'LocalSend 找不到同一 Wi-Fi 下的另一台设备怎么办？',
        answer:
          '优先检查三点：1）关闭两端电脑或手机的代理/VPN（尤其是 TUN 虚拟网卡模式）；2）确认 Windows 防火墙放行了 LocalSend 的 UDP/TCP 53317 端口；3）若路由器开启了 AP 隔离，可在发送界面点击「IP 地址」手动输入目标设备的局域网 IP 进行直连。',
      },
      {
        question: 'LocalSend 传输文件会经过国外服务器或泄露隐私吗？',
        answer:
          '不会。LocalSend 全程在本地局域网内通过 HTTPS (TLS) 点对点直连传输，不需要注册账号，也不依赖任何中转服务器，断掉外网宽带只要路由器开着就能正常传文件。',
      },
      {
        question: 'LocalSend 有 Windows 绿色便携版吗？',
        answer:
          '有。在 GitHub Releases 页面下载文件名包含 `portable.zip` 的压缩包，解压后双击即可运行，不会向系统注册表写入冗余信息。',
      },
    ],
    changelog: [
      {
        version: '1.17.0',
        date: '2026-11-18',
        highlights: [
          '优化多网卡环境下的 mDNS 广播发现速度，降低搜不到设备的概率',
          '新增接收端按发送者自动分文件夹保存选项',
          '修复 macOS 15 托盘图标在高分屏下的模糊问题',
        ],
      },
      {
        version: '1.16.1',
        date: '2026-09-02',
        highlights: [
          '支持在网页端分享模式中同时打包多个文件',
          '提升 Android 15 大文件写入相册的稳定性',
        ],
      },
    ],
    alternativeSlugs: ['snipaste', 'everything', 'flameshot'],
    featured: true,
    accentColor: '#0f766e',
    iconBadge: 'LS',
  },
  {
    id: 'cn-snipaste',
    slug: 'snipaste',
    siteTarget: 'cn',
    name: 'Snipaste',
    subtitle: '截图 + 贴图二合一的桌面视觉效率标杆',
    tldr: 'Snipaste 是一款轻巧无广告的 Windows/macOS 截图标注与桌面贴图工具，按下 F1 像素级选区截图、F3 一键置顶贴图，基础版永久免费。',
    summary:
      '相比系统自带截图工具，Snipaste 真正封神的是「贴图」与「像素级取色」：可以把参考图、报销单、代码片段或接口文档直接悬浮钉在屏幕最顶层，还能滚轮缩放与调透明度，大幅减少来回切窗口。',
    bodyMarkdown: `## 为什么 Snipaste 是装机第一顺位截图工具？

很多用户安装 Snipaste 只是为了替代微信截图，但用过一周后真正离不开的是 **F3 贴图** 与 **自动窗口元素检测**。

### 高频实用技巧

- **像素级精准截选**：按 \`F1\` 启动截图后，悬停自动识别按钮/图标边界，按方向键 \`W/A/S/D\` 可逐像素微调选区。
- **一键贴图置顶（F3）**：不仅能贴截图，剪贴板里的纯文本、HTML 甚至 HEX 色值按 \`F3\` 都能直接变成悬浮卡片钉在桌面上。
- **放大镜取色**：截图状态下按 \`C\` 复制当前光标处 RGB/HEX 色值，按 \`Shift\` 切换颜色格式，前端与设计师极爱。
- **完全离线便携**：Windows 版解压即用，配置文件集中在同目录 \`config.ini\`，换电脑直接拷走即可保留全部快捷键习惯。`,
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
      '频繁做教程标注、马赛克打码与屏幕像素取色的内容创作者',
    ],
    skipIf: [
      '强依赖开源协议审计或 Linux 桌面环境（建议改用开源的 Flameshot）',
      '免费版即可覆盖 95% 需求，若需要自带长截图/OCR 需考虑专业版或 PixPin',
    ],
    downloadChannels: [
      {
        label: '中文官网下载',
        url: 'https://zh.snipaste.com/download.html',
        channelType: 'official',
        note: '提供 Windows 64位免安装压缩包与微软商店版',
      },
      {
        label: '夸克网盘分流',
        url: 'https://pan.quark.cn/s/app-picks-snipaste-demo',
        channelType: 'quark',
        note: '国内高速打包镜像（Win 绿色版 + Mac DMG）',
        extractCode: 'sn26',
      },
      {
        label: '蓝奏云极速直下',
        url: 'https://app-picks.lanzoum.com/snipaste-demo',
        channelType: 'lanzou',
        note: '单压缩包直链，免客户端下载',
        extractCode: 'sp10',
      },
    ],
    faqs: [
      {
        question: 'Snipaste 免费版和专业版有什么区别？日常够用吗？',
        answer:
          '日常完全够用。免费版包含完整的 F1 截图、标注马赛克、放大镜取色、F3 桌面贴图与透明度调节；专业版主要增加多显示器独立配置、自定义快捷键扩展以及更精细的标注工具栏。',
      },
      {
        question: 'Snipaste 支持滚动长截图或文字 OCR 识别吗？',
        answer:
          '标准免费版不内置滚动长截图与 OCR。如果你把开源免费放在第一位，可搭配 Flameshot；如果刚需滚动长图，可留意同类型支持长截图的工具或在浏览器中使用原生全页截屏。',
      },
    ],
    changelog: [
      {
        version: '2.10.6',
        date: '2026-11-10',
        highlights: [
          '优化 Windows 11 多屏不同 DPI 缩放比例下的截图边缘对齐',
          '修复 macOS 15 录屏权限弹窗重复触发的问题',
        ],
      },
    ],
    alternativeSlugs: ['flameshot', 'localsend', 'everything'],
    featured: true,
    accentColor: '#2563eb',
    iconBadge: 'SN',
  },
  {
    id: 'cn-everything',
    slug: 'everything',
    siteTarget: 'cn',
    name: 'Everything',
    subtitle: '毫秒级 Windows 本地文件实时搜索引擎',
    tldr: 'Everything 是仅 2MB 大小的免费 Windows 本地文件秒搜工具，直接读取 NTFS 文件索引，百万级文件键入即出结果，彻底取代卡顿的系统自带搜索。',
    summary:
      'Windows 资源管理器自带搜索动辄转圈几十秒，而 Everything 首次建立 100 万个文件索引仅需 1 秒，内存占用不到 30MB，支持正则表达式、扩展名过滤、路径限定以及实时监测文件变动。',
    bodyMarkdown: `## 为什么每台 Windows 电脑都该装 Everything？

Unlike 传统全盘扫描工具，**Everything** 直接读取 NTFS 卷的 USN 日志与主文件表（MFT），因此几乎零硬盘开销即可完成毫秒级检索。

### 进阶检索语法速查

- **按类型过滤**：输入 \`ext:pdf;docx 报价单\`，秒筛所有 PDF 与 Word 报价文档。
- **按体积清理大文件**：输入 \`size:>1gb\`，立刻找出吃掉 C 盘空间的巨型安装包或视频缓存。
- **按修改日期定位**：输入 \`dm:today\` 或 \`dm:thisweek\`，一秒找回今天刚下载却忘了存哪里的文件。
- **与第三方工具联动**：支持作为 Listary、PowerToys Run 与 uTools 的底层文件检索核心。`,
    platforms: ['windows'],
    categorySlug: 'utilities',
    tags: ['极速搜索', '装机必备', 'Windows神器', '轻量免费'],
    version: '1.4.1.1026',
    sizeDisplay: 'Windows 1.8 MB（绿色单文件）',
    osRequirements: 'Windows 7 / 10 / 11（支持 32/64 位与 ARM64）',
    license: 'MIT 风格免费许可（闭源免费）',
    pricing: 'free',
    pricingLabel: '永久免费 · 零广告',
    adFree: true,
    adFreeNote: '纯绿色工具，零广告、零后台推广',
    networkRequirement: '100% 本地离线运行，无需任何网络权限',
    openSource: false,
    officialUrl: 'https://www.voidtools.com/zh-cn/',
    sameAs: ['https://www.voidtools.com/zh-cn/'],
    testedEnv: 'Windows 11 24H2（NTFS 2TB NVMe，142 万文件实测 < 15ms）',
    verifiedDate: '2026-11-25',
    publishedAt: '2026-08-18',
    updatedAt: '2026-11-25',
    rating: 5.0,
    reviewAuthor: '林澈 · 小众严选编辑部',
    bestFor: [
      '硬盘文件成千上万、经常找不到下载文件或历史文档的 Windows 用户',
      '追求极致轻量化、讨厌后台常驻大体积臃肿套件的极客用户',
    ],
    skipIf: [
      '需要全文检索 PDF / Word 文档内部正文（Everything 主打文件名与元数据秒搜，正文检索建议用 AnyTXT）',
      '仅使用 macOS 平台（macOS 推荐使用系统 Spotlight 或 Raycast）',
    ],
    downloadChannels: [
      {
        label: 'Voidtools 官方网站',
        url: 'https://www.voidtools.com/zh-cn/downloads/',
        channelType: 'official',
        note: '推荐下载 64位便携版或标准安装版（自带 Everything 服务免 UAC 弹窗）',
      },
      {
        label: '蓝奏云极速镜像',
        url: 'https://app-picks.lanzoum.com/everything-demo',
        channelType: 'lanzou',
        note: '仅 1.8MB，免登录秒下',
        extractCode: 'ev14',
      },
    ],
    faqs: [
      {
        question: 'Everything 会占用很多内存或拖慢电脑吗？',
        answer:
          '不会。实测索引 100 万个文件时，Everything 常驻内存仅约 25~40 MB，闲置 CPU 占用接近 0%，几乎感觉不到它的存在。',
      },
      {
        question: '为什么 U 盘或移动硬盘里的文件搜不到？',
        answer:
          'Everything 默认仅自动索引 NTFS 格式的本地分区。如果你的 U 盘是 FAT32 或 exFAT 格式，可在「工具 → 选项 → 文件夹」中手动添加该盘符，即可纳入统一检索。',
      },
    ],
    changelog: [
      {
        version: '1.4.1.1026',
        date: '2026-10-12',
        highlights: [
          '增强 Windows 11 24H2 深色模式与高分屏字体渲染兼容性',
          '修复部分网络映射盘断线重连后的索引刷新延迟',
        ],
      },
    ],
    alternativeSlugs: ['localsend', 'snipaste', 'flameshot'],
    featured: true,
    accentColor: '#d97706',
    iconBadge: 'EV',
  },
  {
    id: 'cn-flameshot',
    slug: 'flameshot',
    siteTarget: 'cn',
    name: 'Flameshot 火焰截图',
    subtitle: '开源跨平台高颜值截图标注工具',
    tldr: 'Flameshot 是一款基于 GPL-3.0 开源协议的免费截图标注工具，支持 Windows 与 macOS，自带箭头、序号气泡、模糊打码与命令行自动化能力。',
    summary:
      '如果你偏爱完全开源、代码透明、无需担心商业授权限制的截图工具，Flameshot 是 Snipaste 最受欢迎的开源平替，特别适合技术文档编写者使用序号气泡快速制作步骤图。',
    bodyMarkdown: `## 开源截图工具里的全能选手

**Flameshot（火焰截图）** 起步于 Linux 开源社区，如今在 Windows 与 macOS 上同样成熟稳定。选区框选后所有标注工具以环形/条形图标贴边展开，一步到位完成箭头、文字、序号与像素化打码。

### 核心特色

- **步骤序号工具**：写软件教程时连续点击即可自动递增 ①②③④，省去手动输入编号。
- **完全开源免费**：GPL-3.0 协议，无任何高级功能付费墙，支持企业内网安全审计后批量部署。
- **CLI 命令行支持**：支持通过脚本定时静默截图并保存到指定路径。`,
    platforms: ['windows', 'macos'],
    categorySlug: 'utilities',
    tags: ['开源免费', '截图标注', 'Snipaste平替', '无广告'],
    version: '12.1.0',
    sizeDisplay: 'Windows 28.4 MB / macOS 31.0 MB',
    osRequirements: 'Windows 10/11、macOS 12+',
    license: 'GPL-3.0 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全开源免费',
    adFree: true,
    adFreeNote: '零广告、开源社区维护、无遥测上报',
    networkRequirement: '纯本地离线运行（图床上传功能默认关闭）',
    openSource: true,
    officialUrl: 'https://flameshot.org/',
    githubUrl: 'https://github.com/flameshot-org/flameshot',
    sameAs: ['https://flameshot.org/', 'https://github.com/flameshot-org/flameshot'],
    testedEnv: 'Windows 11 24H2 + macOS Sequoia 15.3 实测通过',
    verifiedDate: '2026-11-22',
    publishedAt: '2026-09-28',
    updatedAt: '2026-11-22',
    rating: 4.6,
    reviewAuthor: '林澈 · 小众严选编辑部',
    bestFor: [
      '坚持使用 100% 开源软件的开发者与企业合规办公环境',
      '频繁绘制带 ①②③ 编号的操作指南与 Bug 复现截图的测试/产品同学',
    ],
    skipIf: [
      '追求极致的自动窗口元素识别与多图贴图缩放体验（Snipaste 在细节手感上更胜一筹）',
    ],
    downloadChannels: [
      {
        label: '官方网站下载',
        url: 'https://flameshot.org/#download',
        channelType: 'official',
        note: '支持 Windows MSI 安装包与 macOS DMG',
      },
      {
        label: 'GitHub Releases',
        url: 'https://github.com/flameshot-org/flameshot/releases',
        channelType: 'github',
        note: '含便携 ZIP 版与完整校验文件',
      },
      {
        label: '夸克网盘分流',
        url: 'https://pan.quark.cn/s/app-picks-flameshot-demo',
        channelType: 'quark',
        note: '国内镜像分流',
        extractCode: 'fl12',
      },
    ],
    faqs: [
      {
        question: 'Flameshot 和 Snipaste 怎么选？',
        answer:
          '如果你需要开源协议（GPL-3.0）以及内置的序号气泡标注，选 Flameshot；如果你更看重自动识别窗口元素、屏幕取色和极简快速的 F3 桌面贴图，优先选 Snipaste。',
      },
    ],
    changelog: [
      {
        version: '12.1.0',
        date: '2026-09-15',
        highlights: ['改进高分屏标注字体清晰度', '新增快捷键自定义导出配置'],
      },
    ],
    alternativeSlugs: ['snipaste', 'localsend', 'everything'],
    featured: false,
    accentColor: '#9333ea',
    iconBadge: 'FS',
  },
  {
    id: 'cn-pearcleaner',
    slug: 'pearcleaner',
    siteTarget: 'cn',
    name: 'Pearcleaner',
    subtitle: '开源免费、轻巧彻底的 macOS 软件残留卸载神器',
    tldr: 'Pearcleaner 是一款 Apache-2.0 开源免费的 macOS 应用卸载清理工具，仅约 8MB 体积，可一键扫描并彻底删除拖入废纸篓后残留的缓存、偏好设置与后台守护进程。',
    summary:
      'macOS 直接把 App 拖进废纸篓往往会在 ~/Library 留下数百 MB 甚至数 GB 的缓存与 plist 残留。Pearcleaner 是老牌免费工具 AppCleaner 的现代化开源进化版，原生 SwiftUI 打造，支持菜单栏自动监听卸载与孤儿残留扫描。',
    bodyMarkdown: `## 告别付费卸载套件，8MB 开源解决 Mac 残留清理

很多 Mac 新手为了彻底卸载软件不得不花上百元订阅 CleanMyMac，其实单论**应用彻底卸载**，开源的 **Pearcleaner** 已经足够强大且零推销弹窗。

### 实测亮点功能

- **拖拽即删 + 废纸篓监听（Sentinel）**：开启后台轻量哨兵后，只要把应用拖入废纸篓，Pearcleaner 自动弹窗列出关联缓存一键扫净。
- **孤儿文件扫描（Orphaned Files）**：帮你把过去已经手动删掉的软件留在 \`~/Library/Application Support\` 里的陈年垃圾一并挖出来。
- **支持 Homebrew 联动**：如果某个 App 是通过 \`brew install --cask\` 安装的，卸载时可直接联动执行清理，避免后续 \`brew upgrade\` 报错。`,
    platforms: ['macos'],
    categorySlug: 'utilities',
    tags: ['macOS必备', '开源免费', '软件卸载', 'AppCleaner平替'],
    version: '4.3.2',
    sizeDisplay: 'macOS 8.6 MB（Universal 通用版）',
    osRequirements: 'macOS 13 Ventura 及以上（支持 Apple Silicon 与 Intel）',
    license: 'Apache-2.0 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全免费 · 开源无内购',
    adFree: true,
    adFreeNote: '零广告、无付费弹窗、纯原生 SwiftUI',
    networkRequirement: '纯本地离线运行（仅手动检查更新时联网）',
    openSource: true,
    officialUrl: 'https://itsalin.com/appInfo/?id=pearcleaner',
    githubUrl: 'https://github.com/alienator88/Pearcleaner',
    sameAs: [
      'https://itsalin.com/appInfo/?id=pearcleaner',
      'https://github.com/alienator88/Pearcleaner',
    ],
    testedEnv: 'macOS Sequoia 15.3 (Apple M3 Pro) 实测通过',
    verifiedDate: '2026-11-27',
    publishedAt: '2026-09-15',
    updatedAt: '2026-11-27',
    rating: 4.8,
    reviewAuthor: '林澈 · 小众严选编辑部',
    bestFor: [
      '不想为卸载软件支付高昂年费的 macOS 用户',
      '经常尝鲜安装测试工具、希望系统盘长期保持干净整洁的 Mac 玩家',
    ],
    skipIf: [
      '使用 macOS 12 Monterey 或更老系统（旧版系统建议改用 AppCleaner）',
      '寻找 Windows 端卸载工具（Windows 端请看 Geek Uninstaller 或 BCUninstaller）',
    ],
    downloadChannels: [
      {
        label: 'GitHub Releases 官方下载',
        url: 'https://github.com/alienator88/Pearcleaner/releases',
        channelType: 'github',
        note: 'Universal 通用版 DMG，同时兼容 M 芯片与 Intel Mac',
      },
      {
        label: 'Homebrew 命令行安装',
        url: 'https://formulae.brew.sh/cask/pearcleaner',
        channelType: 'homebrew',
        installCommand: 'brew install --cask pearcleaner',
        note: '终端一行命令安装并支持后续自动升级',
      },
      {
        label: '夸克网盘高速分流',
        url: 'https://pan.quark.cn/s/app-picks-pearcleaner-demo',
        channelType: 'quark',
        note: '国内高速 DMG 镜像',
        extractCode: 'pc43',
      },
    ],
    faqs: [
      {
        question: 'Pearcleaner 清理孤儿残留文件安全吗？会误删系统文件吗？',
        answer:
          '默认只会扫描用户目录与标准应用目录中的第三方残留，且删除动作默认进入「废纸篓」而非直接底层抹除，就算误勾选也能立即从废纸篓还原。',
      },
      {
        question: '首次打开 Pearcleaner 提示需要「完全磁盘访问权限」正常吗？',
        answer:
          '正常。macOS 沙盒机制要求卸载工具获取完全磁盘访问权限后，才能读取并清理 ~/Library/Containers 与 LaunchAgents 里的应用残留文件。由于项目完全开源，可放心按引导授权。',
      },
    ],
    changelog: [
      {
        version: '4.3.2',
        date: '2026-11-15',
        highlights: [
          '新增应用瘦身（Lipo）支持，可移除通用二进制中不需要的 Intel 架构代码释放空间',
          '优化孤儿文件扫描匹配规则，减少误报率',
        ],
      },
    ],
    alternativeSlugs: ['localsend', 'snipaste', 'flameshot'],
    featured: true,
    accentColor: '#16a34a',
    iconBadge: 'PC',
  },
  {
    id: 'cn-potplayer',
    slug: 'potplayer',
    siteTarget: 'cn',
    name: 'PotPlayer',
    subtitle: 'Windows 平台口碑封神的万能本地高清视频播放器',
    tldr: 'PotPlayer 是 Windows 端性能强悍、解码全面的免费本地视频播放器，原生支持 4K HDR 硬解、双语外挂字幕与超分辨率滤镜，纯净安装版无广告弹窗。',
    summary:
      '无论是几十 GB 的蓝光原盘 MKV、高码率 HEVC/AV1 视频，还是冷门字幕特效 ASS 文件，PotPlayer 都能开箱流畅播放，并支持高度自定义的快捷键、逐帧步进与画质增强。',
    bodyMarkdown: `## Windows 本地看片与学习的终极播放器

在流媒体充斥贴片广告的时代，拥有一台配置顺手的本地播放器体验截然不同。**PotPlayer** 继承了经典 KMPlayer 基因，启动秒开，低配笔记本也能靠硬件解码流畅播放 4K 60fps 视频。

### 必开实用设置

- **开启硬件解码（DXVA / D3D11）**：按 \`F5\` 进入滤镜设置，勾选内置视频解码器的 D3D11 硬件加速，显著降低 CPU 占用与风扇噪音。
- **在线字幕搜索与实时翻译**：看生肉教程时，支持直接调用翻译插件生成双语字幕，学习外语视频效率翻倍。
- **纯净防弹窗建议**：请务必从官方地址下载原版安装包，切勿通过国内第三方「高速下载器」获取携带流氓全家桶的魔改包。`,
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
    adFreeNote: '中文系统环境无右下角弹窗（需从官方源安装）',
    networkRequirement: '本地播放完全离线（仅在线搜字幕/直播源时需联网）',
    openSource: false,
    officialUrl: 'https://potplayer.daum.net/',
    sameAs: ['https://potplayer.daum.net/'],
    testedEnv: 'Windows 11 24H2 + RTX 4060 / Intel Xe 核显 4K HDR 实测通过',
    verifiedDate: '2026-11-24',
    publishedAt: '2026-09-05',
    updatedAt: '2026-11-24',
    rating: 4.8,
    reviewAuthor: '林澈 · 小众严选编辑部',
    bestFor: [
      '收藏本地蓝光电影、剧集或高清课程视频的 Windows 用户',
      '需要倍速不变调、A-B 循环复读与外挂双语字幕的学习人群',
    ],
    skipIf: [
      '使用 macOS（macOS 端对应体验最好的是开源免费的 IINA）',
      '完全追求开源协议（可改用开源极简的 mpv 或 VLC）',
    ],
    downloadChannels: [
      {
        label: 'PotPlayer 官方网站（64位）',
        url: 'https://potplayer.daum.net/',
        channelType: 'official',
        note: '唯一官方源，安装最后一步请取消勾选额外编解码器或按需勾选 OpenCodec',
      },
      {
        label: '夸克网盘纯净原版镜像',
        url: 'https://pan.quark.cn/s/app-picks-potplayer-demo',
        channelType: 'quark',
        note: '附带官方数字签名校验，绝无第三方捆绑',
        extractCode: 'pp26',
      },
    ],
    video: {
      title: 'PotPlayer 保姆级画质调优：D3D11 硬解、杜比视界与双语字幕 4 分钟配置',
      description:
        '手把手教你避开第三方捆绑包，在 Windows 11 上配置 PotPlayer 硬件解码、无边框极简皮肤与外挂字幕自动加载。',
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
        {
          name: '辨别官方数字签名，避开流氓捆绑包',
          startOffset: 0,
          endOffset: 62,
          summary: '演示如何检查安装包 Kakao 数字签名，确保安装过程零流氓软件。',
        },
        {
          name: '一键开启 D3D11 硬件解码与 HDR 映射',
          startOffset: 62,
          endOffset: 160,
          summary: '在普通 SDR 屏幕上正确还原 4K HDR 电影色彩，告别灰蒙蒙的画面。',
        },
        {
          name: '配置快捷键与无边框极简播放体验',
          startOffset: 160,
          endOffset: 258,
          summary: '设置自动隐藏控制栏、滚轮调音量与方向键 5 秒快进。',
        },
      ],
    },
    faqs: [
      {
        question: '为什么网上有人说 PotPlayer 有广告？',
        answer:
          '主要有两个原因：一是下载到了国内伪装官网的流氓捆绑包；二是极少数版本在韩国 IP 环境下会展示贴片。只要认准 potplayer.daum.net 官方原版并在中文环境下使用，日常本地播放纯净无弹窗。',
      },
      {
        question: '播放 4K HDR 视频画面发灰怎么办？',
        answer:
          '右键视频画面 → 视频 → 视频渲染器选择「内置 Direct3D 11 视频渲染器」，并勾选「HDR 色彩校正 / SMPTE ST 2084 自动转换」，即可在普通显示器上恢复正常明暗对比度。',
      },
    ],
    changelog: [
      {
        version: '250924',
        date: '2026-09-24',
        highlights: [
          '增强 AV1 10-bit 硬件解码兼容性',
          '优化高刷新率显示器上的帧率同步平滑度',
        ],
      },
    ],
    alternativeSlugs: ['localsend'],
    featured: true,
    accentColor: '#eab308',
    iconBadge: 'PP',
  },
  {
    id: 'cn-obsidian',
    slug: 'obsidian',
    siteTarget: 'cn',
    name: 'Obsidian',
    subtitle: '本地优先、永久掌握数据主权的 Markdown 双链知识库',
    tldr: 'Obsidian 是一款本地优先的跨平台 Markdown 知识管理软件，所有笔记以纯文本 .md 文件存于本地硬盘，个人使用完全免费，拥有超过 1800 款社区插件生态。',
    summary:
      '告别云笔记倒闭、涨价锁死导出或断网无法打开的焦虑。Obsidian 直接读取你本地文件夹里的 Markdown 文档，提供双向链接、关系图谱、白板（Canvas）以及高度可扩展的插件体系，适合打造陪伴十年的第二大脑。',
    bodyMarkdown: `## 你的笔记应该只属于你自己的硬盘

在各类云端笔记软件频繁限流、改版甚至停止服务的背景下，**Obsidian** 坚持最朴素也最稳固的原则：**File over App（文件高于应用）**。就算未来某一天不再使用 Obsidian，你留下的依然是清晰可读的标准 \`.md\` 文件夹。

### 为什么重度写作者和研究者偏爱 Obsidian？

- **零云端锁定**：配合 iCloud、坚果云 WebDAV、Git 或 Remotely Save 插件，即可低成本实现多端私有同步。
- **双链与白板思维**：输入 \`[[\` 即可关联任意历史笔记，搭配内置无限画布 Canvas 轻松梳理长文大纲与项目架构。
- **插件生态极其丰富**：Dataview 数据库查询、Excalidraw 手绘架构图、Templater 模板自动化，可按需拼装成你顺手的工作台。`,
    platforms: ['windows', 'macos', 'ios', 'android'],
    categorySlug: 'productivity',
    tags: ['Markdown笔记', '双链知识库', '本地优先', '跨平台'],
    version: '1.8.9',
    sizeDisplay: 'Windows 64.2 MB / macOS 82.0 MB / 移动端 ~35 MB',
    osRequirements: 'Windows 10/11、macOS 12+、iOS 15+、Android 9.0+',
    license: '免费闭源软件（个人免费，商用按需付费）',
    pricing: 'freemium',
    pricingLabel: '个人永久免费 · 官方同步服务可选付费',
    adFree: true,
    adFreeNote: '零广告、无内容审核封号风险、本地文件完全自主',
    networkRequirement: '100% 本地离线编辑与检索（同步功能可选第三方或官方服务）',
    openSource: false,
    officialUrl: 'https://obsidian.md/',
    sameAs: ['https://obsidian.md/', 'https://en.wikipedia.org/wiki/Obsidian_(software)'],
    testedEnv: 'Windows 11 + macOS 15 + iOS 18（3,400 篇笔记库秒开实测）',
    verifiedDate: '2026-11-29',
    publishedAt: '2026-08-30',
    updatedAt: '2026-11-29',
    rating: 4.9,
    reviewAuthor: '林澈 · 小众严选编辑部',
    bestFor: [
      '需要长期沉淀个人知识体系的技术研发、研究生、写作者与独立创作者',
      '重视隐私安全与数据主权，拒绝被单一云笔记厂商绑架的用户',
    ],
    skipIf: [
      '需要多人实时像飞书文档一样在线协同批注编辑（多人协作优先用飞书或 Notion）',
      '完全不想接触 Markdown 语法且不愿花 10 分钟配置同步方案的轻量便签用户',
    ],
    downloadChannels: [
      {
        label: 'Obsidian 官方网站',
        url: 'https://obsidian.md/download',
        channelType: 'official',
        note: '全平台安装包下载，支持简体中文界面',
      },
      {
        label: 'GitHub Releases 镜像源',
        url: 'https://github.com/obsidianmd/obsidian-releases/releases',
        channelType: 'github',
        note: '含 Windows / macOS / Android APK 官方构建',
      },
      {
        label: '夸克网盘全端合集',
        url: 'https://pan.quark.cn/s/app-picks-obsidian-demo',
        channelType: 'quark',
        note: '包含 Win/Mac/Android 安装包与新手起步模板库',
        extractCode: 'ob18',
      },
    ],
    video: {
      title: 'Obsidian 零基础极简入门：5 分钟搭好个人知识库与免费多端同步',
      description:
        '不折腾花哨插件，带你用最短路径理解 Obsidian 仓库目录、双链用法、原生白板 Canvas 以及国内可用的多端免费同步方案。',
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
        {
          name: '创建本地 Vault 仓库与三层极简目录结构',
          startOffset: 0,
          endOffset: 85,
          summary: '推荐用收件箱、主题卡片、项目归档三个文件夹起步，拒绝过度分类焦虑。',
        },
        {
          name: '双链 [[ ]] 与反向链接实战演示',
          startOffset: 85,
          endOffset: 170,
          summary: '演示如何在读书笔记和日常灵感之间建立自然关联，构建网状知识库。',
        },
        {
          name: '国内免费多端同步方案对比（WebDAV / iCloud / Git）',
          startOffset: 170,
          endOffset: 260,
          summary: '分别针对苹果全家桶与 Win+安卓组合给出稳定免费的同步配置步骤。',
        },
        {
          name: '3 个必装不折腾的精选插件推荐',
          startOffset: 260,
          endOffset: 312,
          summary: '介绍 Editing Toolbar、Calendar 与 Remotely Save 的轻量配置。',
        },
      ],
    },
    faqs: [
      {
        question: 'Obsidian 免费版有笔记数量、附件大小或设备数量限制吗？',
        answer:
          '完全没有限制。因为所有文件都存储在你自己的本地设备上，Obsidian 不限制笔记条数、附件大小和安装设备数；官方收费项目主要是省心的官方端到端加密同步（Sync）和一键发布建站（Publish）。',
      },
      {
        question: '国内用户如何在电脑和手机之间免费同步 Obsidian？',
        answer:
          '苹果生态用户直接把仓库建在 iCloud Drive 即可开箱同步；Windows 与安卓用户推荐使用免费插件 Remotely Save 配合阿里云盘/坚果云 WebDAV 或自建 S3 存储桶，稳定且数据加密。',
      },
    ],
    changelog: [
      {
        version: '1.8.9',
        date: '2026-11-20',
        highlights: [
          '全新升级内置 Web Viewer 与表格实时所见即所得编辑体验',
          '大幅降低万级笔记库的移动端冷启动耗时',
        ],
      },
    ],
    alternativeSlugs: ['localsend'],
    featured: true,
    accentColor: '#7c3aed',
    iconBadge: 'OB',
  },
  {
    id: 'cn-legado',
    slug: 'legado',
    siteTarget: 'cn',
    name: '阅读 Legado',
    subtitle: 'Android 端开源纯净、高度可定制的电子书阅读神器',
    tldr: '阅读（Legado）是一款基于 GPL-3.0 开源免费的 Android 阅读器，支持本地 EPUB/TXT 精排与自定义规则书源，零广告、无弹窗且支持离线语音朗读。',
    summary:
      '厌倦了商业阅读 App 满屏开屏广告、章末弹窗和付费 VIP 会员套路？开源项目阅读 Legado 只提供极致干净的排版引擎、阅读器外壳与 TTS 朗读框架，把字体、行距、背景纹理和内容来源的控制权彻底交还给读者。',
    bodyMarkdown: `## 安卓端开源阅读器的天花板

**阅读（Legado）** 最初由开源作者 gedoor 发起，是一款只做「纯净阅读外壳」的开源软件——**软件本身不内置任何盗版或商业内容**，既能作为顶级的本地 EPUB / TXT 电子书阅读器，也允许用户按 JSON 规则接入公开网页或个人书库。

### 核心阅读体验优势

- **出版级排版自定义**：自由导入思源宋体、霞鹜文楷等本地字体，精细微调字距、段距、首行缩进与水墨屏高对比度主题。
- **本地 TXT 智能分章与净化**：导入几十 MB 的长篇本地 TXT 文件时自动正则切分目录，并支持自定义替换规则清除多余空行乱码。
- **WebDAV 进度云备份**：绑定坚果云或自建 WebDAV，换手机时一键恢复书架、阅读进度与排版主题。`,
    platforms: ['android'],
    categorySlug: 'reading',
    tags: ['Android必备', '开源免费', '电子书阅读', '无广告'],
    version: '3.25.10',
    sizeDisplay: 'Android 18.9 MB（APK）',
    osRequirements: 'Android 7.0 及以上（兼容墨水屏电纸书设备）',
    license: 'GPL-3.0 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全开源免费',
    adFree: true,
    adFreeNote: '零开屏广告、零章末广告、无商业推送',
    networkRequirement: '本地 EPUB/TXT 阅读完全离线；WebDAV 同步与在线源按需联网',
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
    bestFor: [
      '拥有大量本地 EPUB/TXT 电子书、追求纯净无广告排版体验的安卓读者',
      '使用开放系统安卓墨水屏电纸书（文石、掌阅、汉王等）的重度阅读者',
    ],
    skipIf: [
      '使用 iPhone / iPad（Legado 仅支持 Android，iOS 端本地阅读可关注香色闺阁或微信读书本地导入）',
      '偏好开箱即看、完全不想整理本地书库或配置的轻度读者',
    ],
    downloadChannels: [
      {
        label: 'GitHub Releases 官方构建',
        url: 'https://github.com/gedoor/legado/releases',
        channelType: 'github',
        note: '优先下载 app-release 稳定版 APK，共存版适合测试',
      },
      {
        label: '蓝奏云纯净 APK 分流',
        url: 'https://app-picks.lanzoum.com/legado-demo',
        channelType: 'lanzou',
        note: '原版签名校验一致，手机浏览器直下',
        extractCode: 'lg32',
      },
    ],
    faqs: [
      {
        question: '为什么刚安装打开阅读 Legado 时书架和发现页都是空的？',
        answer:
          '这是正常设计。Legado 作为合规的开源阅读工具，默认不附带任何内置内容源。你可以直接点击右上角「添加本地」导入手机里的 EPUB/TXT 电子书，或在设置中绑定个人 Calibre / WebDAV 私有书库。',
      },
      {
        question: 'Legado 适合装在安卓墨水屏电纸书上吗？',
        answer:
          '非常适合。在「界面设置」中开启「电子墨水屏模式」后，软件会自动关闭翻页动画并强化纯黑白对比度，实测在文石等设备上的翻页残影极低。',
      },
    ],
    changelog: [
      {
        version: '3.25.10',
        date: '2026-10-28',
        highlights: [
          '优化大体积 EPUB 插图内存释放机制，降低老旧电纸书闪退率',
          '改进 Android 15 边缘手势与翻页区域的防误触判定',
        ],
      },
    ],
    alternativeSlugs: [],
    featured: false,
    accentColor: '#dc2626',
    iconBadge: 'LG',
  },
];

const CN_TOPICS: TopicCollection[] = [
  {
    slug: 'zhuangji-bibei',
    siteTarget: 'cn',
    title: '2026 装机必备免费神器清单（零广告实测版）',
    tldr: '每一台新 Windows / macOS 电脑拿到手后最值得第一时间安装的 5 款纯净效率软件，全部经过实机验证，拒绝全家桶与弹窗广告。',
    description:
      '重装系统或换新电脑时，最怕被搜索引擎前排的「高速下载器」坑进广告全家桶。这份精选合集覆盖局域网传文件、截图标注、本地秒搜、高清解码播放与彻底卸载五大刚需场景。',
    badge: '装机必备',
    updatedAt: '2026-11-28',
    appSlugs: ['localsend', 'snipaste', 'everything', 'pearcleaner', 'potplayer'],
    editorNote: '全部提供官方直链与国内网盘分流，并标注开源协议与实测系统版本。',
  },
  {
    slug: 'kaiyuan-wu-guanggao',
    siteTarget: 'cn',
    title: '完全开源无广告的跨平台精选软件',
    tldr: '代码公开可审计、零商业广告、不强迫登录账号的开源实用软件合集，覆盖传文件、截图、卸载与纯净阅读。',
    description:
      '开源软件不仅意味着永久免费，更意味着隐私透明与社区持续演进。我们筛选了日常上手门槛低、界面美观且稳定维护的开源好物。',
    badge: '开源精选',
    updatedAt: '2026-11-27',
    appSlugs: ['localsend', 'flameshot', 'pearcleaner', 'legado'],
    editorNote: '所有收录项目均附带 GitHub 开源仓库与协议说明。',
  },
];

// ============================================================================
// GLOBAL (English-only) Seed Dataset — Zero Chinese leakage!
// ============================================================================

const GLOBAL_CATEGORIES: Category[] = [
  {
    slug: 'utilities',
    siteTarget: 'global',
    name: 'System Utilities',
    description:
      'Fast, ad-free system tools for cross-platform file transfer, app uninstalling, and keyboard-driven workflows.',
    seoDescription:
      'Hand-tested open-source and indie system utilities for macOS, Windows, iOS, and Android.',
  },
  {
    slug: 'productivity',
    siteTarget: 'global',
    name: 'Productivity & Notes',
    description:
      'Local-first knowledge bases, Markdown editors, and distraction-free personal workflow software.',
    seoDescription:
      'Best local-first productivity and note-taking apps verified for privacy, speed, and longevity.',
  },
];

const GLOBAL_APPS: SoftwareApp[] = [
  {
    id: 'global-localsend',
    slug: 'localsend',
    siteTarget: 'global',
    name: 'LocalSend',
    subtitle: 'Open-Source AirDrop Alternative Across Windows, macOS, iOS & Android',
    tldr: 'LocalSend is a free, open-source, offline LAN file-sharing app that transfers full-resolution photos, videos, and folders between Windows, macOS, iOS, and Android with zero cloud uploads.',
    summary:
      'Stop emailing files to yourself or losing photo quality in chat apps. LocalSend discovers nearby devices on the same Wi-Fi automatically and transfers data directly over encrypted local HTTPS at full gigabit speed.',
    bodyMarkdown: `## Why LocalSend Wins for Multi-OS Households

Apple AirDrop is effortless until you need to move a 4GB video to a Windows workstation or an Android phone. **LocalSend** brings that exact instant-discovery feel to every major operating system under the MIT license.

### Verified Lab Highlights

- **Full Gigabit LAN Throughput**: Sustained **68-85 MB/s** transferring 4K ProRes clips over Wi-Fi 6 without touching external servers.
- **Browser Share Fallback**: Need to send a file to a guest who has not installed the app? Toggle Share via Link to expose a temporary local URL and QR code.
- **Zero Account Friction**: No logins, no analytics trackers, and works on air-gapped local networks.`,
    platforms: ['windows', 'macos', 'ios', 'android'],
    categorySlug: 'utilities',
    tags: ['open-source', 'airdrop-alternative', 'lan-transfer', 'privacy-first'],
    version: '1.17.0',
    sizeDisplay: 'Windows 24.6 MB / macOS 38.2 MB / Android 21.4 MB',
    osRequirements: 'Windows 10/11, macOS 12+, iOS 13+, Android 7.0+',
    license: 'MIT License',
    pricing: 'open-source',
    pricingLabel: '100% Free & Open Source',
    adFree: true,
    adFreeNote: 'Zero ads, zero trackers, no account required',
    networkRequirement: 'Offline LAN only (same Wi-Fi or personal hotspot)',
    openSource: true,
    officialUrl: 'https://localsend.org/',
    githubUrl: 'https://github.com/localsend/localsend',
    sameAs: [
      'https://localsend.org/',
      'https://github.com/localsend/localsend',
      'https://en.wikipedia.org/wiki/LocalSend',
    ],
    testedEnv: 'Windows 11 24H2 + macOS Sequoia 15.3 + iOS 18.3',
    verifiedDate: '2026-11-28',
    publishedAt: '2026-09-10',
    updatedAt: '2026-11-28',
    rating: 4.9,
    reviewAuthor: 'Alex Mercer · App Picks Editorial',
    bestFor: [
      'Mixed-device users switching daily between Mac, Windows PC, iPhone, and Android',
      'Creators moving uncompressed 4K video and RAW archives without cloud fees',
      'Privacy-conscious teams working on restricted or offline local networks',
    ],
    skipIf: [
      'You need remote transfers over the internet across different cities',
      'You want automated continuous two-way folder syncing (use Syncthing instead)',
    ],
    downloadChannels: [
      {
        label: 'Official Website',
        url: 'https://localsend.org/download',
        channelType: 'official',
        note: 'Signed installers for all desktop and mobile platforms',
      },
      {
        label: 'GitHub Releases',
        url: 'https://github.com/localsend/localsend/releases',
        channelType: 'github',
        note: 'Portable Windows ZIP builds and SHA-256 checksums',
      },
      {
        label: 'Winget (Windows CLI)',
        url: 'https://winstall.app/apps/LocalSend.LocalSend',
        channelType: 'winget',
        platform: 'windows',
        installCommand: 'winget install LocalSend.LocalSend',
        note: 'Fast one-line Windows package manager install',
      },
      {
        label: 'Homebrew Cask (macOS)',
        url: 'https://formulae.brew.sh/cask/localsend',
        channelType: 'homebrew',
        platform: 'macos',
        installCommand: 'brew install --cask localsend',
        note: 'Native Apple Silicon and Intel cask',
      },
    ],
    video: {
      title: 'LocalSend Walkthrough: AirDrop Between Windows, Mac, and iPhone in 3 Minutes',
      description:
        'Hands-on walkthrough covering Windows Firewall port 53317 setup, Quick Save auto-accept, and direct IP fallback on segmented Wi-Fi.',
      provider: 'youtube',
      videoId: 'dQw4w9WgXcQ',
      embedUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1',
      watchUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      durationIso: 'PT3M30S',
      durationDisplay: '03:30',
      uploadDate: '2026-11-20',
      thumbnailUrl: '/images/video-poster-localsend.svg',
      posterAlt: 'LocalSend cross-platform setup video walkthrough poster',
      chapters: [
        {
          name: 'Install & Allow Firewall Port 53317',
          startOffset: 0,
          endOffset: 50,
          summary: 'Ensure private network discovery is enabled on Windows 11 during first launch.',
        },
        {
          name: 'Full-Speed 4K Transfer Benchmark',
          startOffset: 50,
          endOffset: 130,
          summary: 'Real-world transfer test between MacBook Pro and Windows 11 over Wi-Fi 6.',
        },
        {
          name: 'Browser Link Mode & Direct IP Fallback',
          startOffset: 130,
          endOffset: 210,
          summary: 'Send files to devices without the app and bypass strict office AP isolation.',
        },
      ],
    },
    faqs: [
      {
        question: 'Why are my devices not discovering each other in LocalSend?',
        answer:
          'First pause any VPN using TUN routing, verify TCP/UDP port 53317 is allowed in Windows Defender Firewall, and if your router enables AP isolation, tap the manual IP button to enter the target device LAN IP directly.',
      },
      {
        question: 'Does LocalSend upload my files to an external cloud server?',
        answer:
          'No. Every transfer happens peer-to-peer over your local Wi-Fi using encrypted HTTPS (TLS) directly between the sending and receiving devices.',
      },
    ],
    changelog: [
      {
        version: '1.17.0',
        date: '2026-11-18',
        highlights: [
          'Improved mDNS discovery reliability on multi-NIC workstations',
          'Added per-sender subfolder organization for auto-saved transfers',
        ],
      },
    ],
    alternativeSlugs: ['pearcleaner', 'raycast'],
    featured: true,
    accentColor: '#0f766e',
    iconBadge: 'LS',
  },
  {
    id: 'global-pearcleaner',
    slug: 'pearcleaner',
    siteTarget: 'global',
    name: 'Pearcleaner',
    subtitle: 'Lightweight Open-Source macOS App Uninstaller & Leftover Cleaner',
    tldr: 'Pearcleaner is an 8MB Apache-2.0 open-source macOS app uninstaller that removes hidden ~/Library caches, plist files, launch agents, and orphaned leftovers safely.',
    summary:
      'Dragging a macOS app to the Trash leaves behind gigabytes of Application Support data and background helpers. Pearcleaner replaces paid cleaner suites with a native SwiftUI app featuring Sentinel Trash monitoring and Homebrew integration.',
    bodyMarkdown: `## Native SwiftUI Cleanup Without Subscription Bloat

Inspired by the classic AppCleaner, **Pearcleaner** modernizes macOS app removal with orphaned file scanning, universal binary thinning (Lipo), and seamless \`brew uninstall --cask\` hooks.

### Key Capabilities

- **Sentinel Auto-Monitor**: Automatically prompts to clean leftover files the moment you drag any app to Trash.
- **Orphaned Leftovers Scan**: Surfaces abandoned folders from apps you deleted months ago.
- **Trash-First Safety**: Deleted artifacts move to Trash first so accidental clicks remain reversible.`,
    platforms: ['macos'],
    categorySlug: 'utilities',
    tags: ['macos', 'open-source', 'uninstaller', 'appcleaner-alternative'],
    version: '4.3.2',
    sizeDisplay: 'macOS 8.6 MB (Universal)',
    osRequirements: 'macOS 13 Ventura or newer (Apple Silicon & Intel)',
    license: 'Apache-2.0 License',
    pricing: 'open-source',
    pricingLabel: '100% Free & Open Source',
    adFree: true,
    adFreeNote: 'Zero upsells, zero background bloat, native SwiftUI',
    networkRequirement: '100% offline (optional manual update checks)',
    openSource: true,
    officialUrl: 'https://itsalin.com/appInfo/?id=pearcleaner',
    githubUrl: 'https://github.com/alienator88/Pearcleaner',
    sameAs: [
      'https://itsalin.com/appInfo/?id=pearcleaner',
      'https://github.com/alienator88/Pearcleaner',
    ],
    testedEnv: 'macOS Sequoia 15.3 (Apple M3 Pro)',
    verifiedDate: '2026-11-27',
    publishedAt: '2026-09-15',
    updatedAt: '2026-11-27',
    rating: 4.8,
    reviewAuthor: 'Alex Mercer · App Picks Editorial',
    bestFor: [
      'Mac users who want thorough app cleanup without paying annual cleaner subscriptions',
      'Developers testing Homebrew casks and indie utilities frequently',
    ],
    skipIf: [
      'You run macOS 12 Monterey or older (AppCleaner still supports legacy macOS versions)',
      'You are looking for a Windows uninstaller (try Bulk Crap Uninstaller instead)',
    ],
    downloadChannels: [
      {
        label: 'GitHub Releases',
        url: 'https://github.com/alienator88/Pearcleaner/releases',
        channelType: 'github',
        note: 'Universal DMG for Apple Silicon and Intel Macs',
      },
      {
        label: 'Homebrew Cask',
        url: 'https://formulae.brew.sh/cask/pearcleaner',
        channelType: 'homebrew',
        platform: 'macos',
        installCommand: 'brew install --cask pearcleaner',
        note: 'Recommended install path for macOS developers',
      },
      {
        label: 'Official App Page',
        url: 'https://itsalin.com/appInfo/?id=pearcleaner',
        channelType: 'official',
        note: 'Project overview and release notes',
      },
    ],
    faqs: [
      {
        question: 'Does Pearcleaner require Full Disk Access on macOS?',
        answer:
          'Yes. macOS sandboxing requires Full Disk Access so Pearcleaner can inspect ~/Library/Containers, Preferences, and LaunchAgents for leftover files tied to the app you are uninstalling.',
      },
    ],
    changelog: [
      {
        version: '4.3.2',
        date: '2026-11-15',
        highlights: [
          'Added Lipo architecture thinning to reclaim space from Universal binaries',
          'Refined orphan detection heuristics to reduce false positives',
        ],
      },
    ],
    alternativeSlugs: ['localsend', 'raycast'],
    featured: true,
    accentColor: '#16a34a',
    iconBadge: 'PC',
  },
  {
    id: 'global-raycast',
    slug: 'raycast',
    siteTarget: 'global',
    name: 'Raycast',
    subtitle: 'Extensible Command Bar & Spotlight Replacement for Power Users',
    tldr: 'Raycast is a blazing-fast keyboard launcher for macOS and Windows that combines clipboard history, window management, snippets, and 1,500+ community extensions in a free core app.',
    summary:
      'Replace four separate menu-bar utilities with one sub-50ms command palette. Raycast handles app launching, fuzzy file search, clipboard history, text snippets, and GitHub/Linear/Jira workflows directly from your keyboard.',
    bodyMarkdown: `## One Command Palette to Replace Four Menu-Bar Apps

Rather than juggling separate tools for window snapping, clipboard history, and text expansion, **Raycast** unifies them into a single instant launcher with a vibrant TypeScript/React extension store.

### Highlights From Daily Testing

- **Built-In Essentials (Free)**: Unlimited clipboard history search, window tiling hotkeys, text snippets, and unit/currency math.
- **Developer Ecosystem**: Trigger GitHub PR checks, kill stuck local ports, or format JSON without leaving your editor.`,
    platforms: ['macos', 'windows'],
    categorySlug: 'utilities',
    tags: ['launcher', 'spotlight-alternative', 'keyboard-workflow', 'clipboard-manager'],
    version: '1.92.0',
    sizeDisplay: 'macOS 44.0 MB / Windows 51.2 MB',
    osRequirements: 'macOS 13+ or Windows 11',
    license: 'Proprietary (Free Personal Tier)',
    pricing: 'freemium',
    pricingLabel: 'Free Core · Pro Sync & AI Optional',
    adFree: true,
    adFreeNote: 'No third-party ads; optional Pro subscription for cloud sync and AI',
    networkRequirement: 'Core launcher works offline; extension store requires internet',
    openSource: false,
    officialUrl: 'https://www.raycast.com/',
    githubUrl: 'https://github.com/raycast/extensions',
    sameAs: ['https://www.raycast.com/', 'https://github.com/raycast/extensions'],
    testedEnv: 'macOS Sequoia 15.3 + Windows 11 24H2',
    verifiedDate: '2026-11-26',
    publishedAt: '2026-10-02',
    updatedAt: '2026-11-26',
    rating: 4.8,
    reviewAuthor: 'Alex Mercer · App Picks Editorial',
    bestFor: [
      'Developers and designers who prefer keyboard-first workflows over mouse hunting',
      'Users consolidating clipboard manager, window manager, and snippets into one app',
    ],
    skipIf: [
      'You strictly require a 100% open-source core binary',
      'You only need basic built-in app launching with zero customization',
    ],
    downloadChannels: [
      {
        label: 'Official Website',
        url: 'https://www.raycast.com/',
        channelType: 'official',
        note: 'Direct download for macOS and Windows',
      },
      {
        label: 'Homebrew Cask',
        url: 'https://formulae.brew.sh/cask/raycast',
        channelType: 'homebrew',
        platform: 'macos',
        installCommand: 'brew install --cask raycast',
        note: 'Fast CLI installation on macOS',
      },
      {
        label: 'Winget (Windows CLI)',
        url: 'https://www.raycast.com/windows',
        channelType: 'winget',
        platform: 'windows',
        installCommand: 'winget install Raycast.Raycast',
        note: 'Official Windows package',
      },
    ],
    faqs: [
      {
        question: 'Is Raycast actually usable without paying for Raycast Pro?',
        answer:
          'Yes. All core productivity tools—app search, clipboard history, snippets, window management, quicklinks, and community extensions—are completely free for personal use.',
      },
    ],
    changelog: [
      {
        version: '1.92.0',
        date: '2026-11-19',
        highlights: [
          'Expanded Windows native window-snapping presets',
          'Reduced idle memory footprint for background extensions',
        ],
      },
    ],
    alternativeSlugs: ['localsend', 'pearcleaner'],
    featured: true,
    accentColor: '#e11d48',
    iconBadge: 'RC',
  },
  {
    id: 'global-obsidian',
    slug: 'obsidian',
    siteTarget: 'global',
    name: 'Obsidian',
    subtitle: 'Local-First Markdown Knowledge Base You Own Forever',
    tldr: 'Obsidian is a local-first Markdown note-taking app for Windows, macOS, iOS, and Android that stores every note as plain .md files on your disk with 1,800+ community plugins.',
    summary:
      'Built around the File over App philosophy, Obsidian gives you bidirectional links, an interactive graph view, infinite Canvas boards, and total offline data ownership without locking your writing inside a proprietary cloud database.',
    bodyMarkdown: `## File Over App: Notes Built to Outlast Any SaaS Tool

Every vault in **Obsidian** is simply a folder of standard Markdown files on your drive. Open them in VS Code, version them in Git, or back them up anywhere—your knowledge remains portable forever.

### Why It Stands Out

- **Offline-First Speed**: Instant full-text search across thousands of Markdown files with zero latency.
- **Composable Plugin Ecosystem**: Add Dataview queries, Excalidraw sketches, or custom templates only when your workflow calls for them.`,
    platforms: ['windows', 'macos', 'ios', 'android'],
    categorySlug: 'productivity',
    tags: ['markdown', 'local-first', 'pkm', 'knowledge-base'],
    version: '1.8.9',
    sizeDisplay: 'Windows 64.2 MB / macOS 82.0 MB / Mobile ~35 MB',
    osRequirements: 'Windows 10/11, macOS 12+, iOS 15+, Android 9.0+',
    license: 'Free for Personal Use (Commercial License Optional)',
    pricing: 'freemium',
    pricingLabel: 'Free Personal Use · Optional Sync',
    adFree: true,
    adFreeNote: 'Zero ads, zero telemetry on your notes, full local ownership',
    networkRequirement: '100% offline capable; optional paid or third-party sync',
    openSource: false,
    officialUrl: 'https://obsidian.md/',
    sameAs: ['https://obsidian.md/', 'https://en.wikipedia.org/wiki/Obsidian_(software)'],
    testedEnv: 'Windows 11 24H2 + macOS Sequoia 15.3 + iOS 18.3',
    verifiedDate: '2026-11-29',
    publishedAt: '2026-08-30',
    updatedAt: '2026-11-29',
    rating: 4.9,
    reviewAuthor: 'Alex Mercer · App Picks Editorial',
    bestFor: [
      'Writers, engineers, and researchers building a durable multi-year personal knowledge base',
      'Privacy-focused users who refuse proprietary cloud lock-in',
    ],
    skipIf: [
      'Your top requirement is real-time multiplayer team document collaboration',
      'You prefer a zero-configuration cloud notebook with built-in team permissions',
    ],
    downloadChannels: [
      {
        label: 'Official Website',
        url: 'https://obsidian.md/download',
        channelType: 'official',
        note: 'All desktop and mobile installers',
      },
      {
        label: 'Homebrew Cask',
        url: 'https://formulae.brew.sh/cask/obsidian',
        channelType: 'homebrew',
        platform: 'macos',
        installCommand: 'brew install --cask obsidian',
        note: 'One-line macOS install',
      },
      {
        label: 'Winget (Windows CLI)',
        url: 'https://winstall.app/apps/Obsidian.Obsidian',
        channelType: 'winget',
        platform: 'windows',
        installCommand: 'winget install Obsidian.Obsidian',
        note: 'One-line Windows install',
      },
    ],
    video: {
      title: 'Obsidian in 5 Minutes: Clean Vault Setup Without Plugin Overload',
      description:
        'Learn a sustainable three-folder Obsidian vault architecture, wikilinks, Canvas boards, and reliable multi-device sync options.',
      provider: 'youtube',
      videoId: 'dQw4w9WgXcQ',
      embedUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1',
      watchUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      durationIso: 'PT5M08S',
      durationDisplay: '05:08',
      uploadDate: '2026-11-25',
      thumbnailUrl: '/images/video-poster-obsidian.svg',
      posterAlt: 'Obsidian clean vault setup video walkthrough poster',
      chapters: [
        {
          name: 'Create a Local Vault & Three-Folder Layout',
          startOffset: 0,
          endOffset: 90,
          summary: 'Start with Inbox, Evergreen Notes, and Projects to prevent taxonomy bloat.',
        },
        {
          name: 'Wikilinks & Backlinks in Action',
          startOffset: 90,
          endOffset: 195,
          summary: 'Connect research notes organically using double-bracket links.',
        },
        {
          name: 'Comparing iCloud, Git & Official Sync',
          startOffset: 195,
          endOffset: 308,
          summary: 'Pick the lowest-friction sync method for your OS combination.',
        },
      ],
    },
    faqs: [
      {
        question: 'Does the free version of Obsidian limit notes or devices?',
        answer:
          'No. Because your vault lives locally on your hard drive, there are zero caps on note count, vault size, or devices. Paid add-ons are strictly optional for encrypted official sync and publishing.',
      },
    ],
    changelog: [
      {
        version: '1.8.9',
        date: '2026-11-20',
        highlights: [
          'Faster mobile vault cold starts on 10k+ note libraries',
          'Improved visual Markdown table editor',
        ],
      },
    ],
    alternativeSlugs: ['raycast'],
    featured: true,
    accentColor: '#7c3aed',
    iconBadge: 'OB',
  },
];

const GLOBAL_TOPICS: TopicCollection[] = [
  {
    slug: 'indie-essentials',
    siteTarget: 'global',
    title: '2026 Indie Essentials: Ad-Free Utilities for Mac & Windows',
    tldr: 'Four hand-tested, zero-ad software essentials every new Mac or Windows machine deserves on day one.',
    description:
      'Skip bloated freemium suites and adware download portals. These four tools cover cross-platform file transfer, thorough app removal, keyboard workflows, and local-first note ownership.',
    badge: 'Editors Choice',
    updatedAt: '2026-11-28',
    appSlugs: ['localsend', 'pearcleaner', 'raycast', 'obsidian'],
    editorNote: 'Every entry includes official installers plus Homebrew and Winget CLI commands.',
  },
];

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
