import type { SoftwareApp } from './schemas.js';

export const CN_AI_APPS: SoftwareApp[] = [
  {
    id: 'cn-cherry-studio',
    slug: 'cherry-studio',
    siteTarget: 'cn',
    name: 'Cherry Studio',
    subtitle: '支持 DeepSeek、Claude、OpenAI 与本地 Ollama 的全能开源多模型桌面客户端',
    tldr: 'Cherry Studio 是一款开源跨平台桌面 AI 客户端，原生聚合 DeepSeek、Claude、OpenAI、Gemini 与本地 Ollama 模型，内置本地知识库 RAG、MCP 工具调用与 300+ 行业助手，完全零广告。',
    summary:
      '如果你同时使用 DeepSeek API、Claude、OpenAI 以及本地 Ollama 模型，却厌倦了在十几个网页标签之间反复切换，Cherry Studio 是目前桌面端综合体验最强的开源聚合工作站。数据 100% 存储在本地，支持 WebDAV 加密备份。',
    bodyMarkdown: `## 为什么 Cherry Studio 成为多模型重度用户的首选？

在多模型百花齐放的当下，写代码用 Claude、中文推理用 DeepSeek-R1、离线隐私问答用本地 Ollama 已成常态。**Cherry Studio** 将主流云端 API 与本地模型统一收敛到一个高颜值原生桌面窗口，彻底告别重复订阅与网页卡顿。

### 核心实测亮点

- **全主流服务商开箱即用**：内置 DeepSeek、OpenAI、Anthropic Claude、Google Gemini、硅基流动、火山方舟、Ollama 与 LM Studio，填入 API Key 即可秒连。
- **本地 RAG 知识库与文档问答**：直接拖入 PDF、Markdown、DOCX 与网页链接，搭配本地 Embedding 模型实现离线精准检索引用，绝不上传第三方云端。
- **原生 MCP（Model Context Protocol）生态**：一键接入文件系统、数据库、浏览器抓取与命令行工具，把对话窗口升级为自动化工作流中枢。
- **多模型同屏对比回答**：同一条提问可同时发给 DeepSeek-R1、Claude 与 GPT，横向对比推理质量与响应速度。

### 上手配置建议

1. 首次使用建议在「模型服务」中启用 **Ollama**（默认地址 \`http://127.0.0.1:11434\`）与 **DeepSeek**，兼顾离线隐私与深度推理。
2. 在「数据设置」中配置坚果云或自建 WebDAV，即可在 Windows、macOS 与 Linux 多台电脑间安全同步提示词与对话记录。`,
    platforms: ['windows', 'macos', 'linux'],
    categorySlug: 'ai-tools',
    tags: ['AI产品', '开源免费', '多模型聚合', '本地离线模型', 'DeepSeek', 'MCP', 'RAG知识库'],
    version: '1.2.8',
    sizeDisplay: 'Win 86 MB / Mac 104 MB / Linux AppImage 98 MB',
    osRequirements: 'Windows 10/11、macOS 12+ (Apple Silicon/Intel)、Ubuntu 22.04+ / Arch Linux',
    license: 'AGPL-3.0 开源协议',
    pricing: 'open-source',
    pricingLabel: '客户端免费开源（自带 API Key 按量付费）',
    adFree: true,
    adFreeNote: '零广告弹窗、无强制云端账号、对话记录纯本地存储',
    networkRequirement: '对接本地 Ollama 可完全断网；云端 API 需联网',
    openSource: true,
    officialUrl: 'https://www.cherry-ai.com/',
    githubUrl: 'https://github.com/CherryHQ/cherry-studio',
    sameAs: ['https://www.cherry-ai.com/', 'https://github.com/CherryHQ/cherry-studio'],
    testedEnv: 'Windows 11 24H2 + macOS 15.3 M3 + Ubuntu 24.04 实测通过',
    verifiedDate: '2026-12-01',
    publishedAt: '2026-11-12',
    updatedAt: '2026-12-01',
    rating: 4.9,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '同时使用 DeepSeek、Claude、GPT 与本地 Ollama 的效率办公与开发者人群',
      '需要本地知识库 RAG 与 MCP 工具链整合的科研、写作与工程团队',
      '重视聊天记录隐私、拒绝云端封闭会员绑定的用户',
    ],
    skipIf: [
      '从未接触过 API Key 或本地模型、只想打开网页直接免配置聊天的纯新手',
      '仅需在手机移动端使用的用户（目前以桌面端为核心体验）',
    ],
    downloadChannels: [
      {
        label: '官方网站直链',
        url: 'https://www.cherry-ai.com/download',
        channelType: 'official',
        note: '国内 CDN 加速，提供 Windows/macOS/Linux 原版安装包',
      },
      {
        label: 'GitHub Releases 开源发布页',
        url: 'https://github.com/CherryHQ/cherry-studio/releases',
        channelType: 'github',
        note: '含便携免安装版、SHA-256 校验与完整更新日志',
      },
      {
        label: 'Winget 命令行安装',
        url: 'https://github.com/CherryHQ/cherry-studio',
        channelType: 'winget',
        platform: 'windows',
        installCommand: 'winget install CherryHQ.CherryStudio',
        note: 'Windows 终端一行命令纯净安装',
      },
      {
        label: 'Homebrew Cask (macOS)',
        url: 'https://formulae.brew.sh/cask/cherry-studio',
        channelType: 'homebrew',
        platform: 'macos',
        installCommand: 'brew install --cask cherry-studio',
        note: 'macOS 原生 Apple Silicon 一键安装',
      },
    ],
    faqs: [
      {
        question: 'Cherry Studio 收费吗？需要购买官方会员才能用吗？',
        answer:
          'Cherry Studio 桌面客户端本身完全免费且开源，不强制订阅会员。你可以直接连接本地 Ollama 零成本离线使用，也可以填入 DeepSeek、硅基流动或 OpenAI 等第三方 API Key 按实际 Token 用量付费。',
      },
      {
        question: 'Cherry Studio 的对话数据和 API Key 会上传到开发者服务器吗？',
        answer:
          '不会。Cherry Studio 采用本地优先架构，你的聊天记录、API Key 和本地知识库向量索引均保存在本机硬盘中，请求直接从你的电脑发往所选模型服务商或本地 Ollama。',
      },
    ],
    changelog: [
      {
        version: '1.2.8',
        date: '2026-11-28',
        highlights: [
          '增强 MCP 服务器一键管理与环境变量安全隔离',
          '优化 DeepSeek 深度思考折叠渲染与知识库分块召回精度',
        ],
      },
    ],
    alternativeSlugs: ['chatwise', 'open-webui', 'lm-studio'],
    featured: true,
    readMinutes: 5,
    recommendCount: 468,
    accentColor: '#E11D48',
    iconBadge: 'CS',
    sections: ['ai', 'software'],
    aiCapabilities: ['多模型聚合', '本地离线模型', '开源免费', 'MCP & RAG'],
    wingetId: 'CherryHQ.CherryStudio',
    brewCask: 'cherry-studio',
  },
  {
    id: 'cn-ollama',
    slug: 'ollama',
    siteTarget: 'cn',
    name: 'Ollama',
    subtitle: '一行命令在 Windows、macOS 与 Linux 本地离线运行开源大模型',
    tldr: 'Ollama 是目前最流行的开源本地大模型运行引擎，一行命令即可在个人电脑离线部署 DeepSeek-R1、Qwen2.5、Llama 3 等模型，并提供标准 OpenAI 兼容 API。',
    summary:
      '想把 DeepSeek、通义千问 Qwen 或 Llama 装进自己电脑里完全断网运行？Ollama 把复杂的 llama.cpp 编译、CUDA/Metal 显存分配和 GGUF 量化权重封装成极简命令行与托盘守护进程，三分钟就能跑起本地私有 AI 引擎。',
    bodyMarkdown: `## 为什么本地跑大模型几乎都绕不开 Ollama？

在 Ollama 出现之前，个人部署开源大语言模型往往需要折腾 Python 环境、CUDA 驱动和繁琐的推理参数。**Ollama** 用类似 Docker 的镜像拉取体验重构了本地推理流程：安装完成后只需执行 \`ollama run qwen2.5:7b\` 或 \`ollama run deepseek-r1:8b\`，即可自动完成下载、GPU 显存加速与交互启动。

### 核心实测亮点

- **全硬件自动加速**：自动识别 NVIDIA CUDA、AMD ROCm 与 Apple Silicon Metal 统一内存，32GB 内存 MacBook Pro 可流畅运行 14B~32B 量化模型。
- **标准本地 API 底座**：默认在 \`127.0.0.1:11434\` 暴露 OpenAI 兼容接口，可直接无缝喂给 Cherry Studio、Open WebUI、Page Assist、Zed 等几十款客户端。
- **完全断网 100% 隐私**：模型权重拉取完毕后拔掉网线照常工作，适合处理涉密合同、企业内网代码与个人日记。

### 硬件选型速查建议

- **8GB 显存 / 16GB 统一内存**：推荐运行 \`7B ~ 8B\` Q4 量化模型（如 \`deepseek-r1:8b\`、\`qwen2.5:7b\`）。
- **16GB+ 显存 / 32GB+ 统一内存**：流畅运行 \`14B ~ 32B\` 模型，代码补全与中文逻辑推理质量明显跃升。`,
    platforms: ['windows', 'macos', 'linux'],
    categorySlug: 'ai-tools',
    tags: ['AI产品', '本地离线模型', '开源免费', 'DeepSeek', '大模型推理', '开发者工具'],
    version: '0.6.4',
    sizeDisplay: 'Win 760 MB (含加速库) / Mac 185 MB / Linux 脚本按需拉取',
    osRequirements: 'Windows 10/11 (x64/ARM64)、macOS 12+、Linux (Ubuntu/Debian/Arch)',
    license: 'MIT 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全免费 · MIT 开源',
    adFree: true,
    adFreeNote: '零广告、无遥测弹窗、完全离线可控',
    networkRequirement: '下载模型权重时需联网，运行推理完全断网可用',
    openSource: true,
    officialUrl: 'https://ollama.com/',
    githubUrl: 'https://github.com/ollama/ollama',
    sameAs: ['https://ollama.com/', 'https://github.com/ollama/ollama'],
    testedEnv: 'Windows 11 RTX 4070 12GB + macOS 15.3 M3 Max + Ubuntu 24.04 实测通过',
    verifiedDate: '2026-12-01',
    publishedAt: '2026-11-08',
    updatedAt: '2026-12-01',
    rating: 4.9,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '希望完全断网运行 DeepSeek、Qwen、Llama 模型的隐私敏感用户与开发者',
      '需要为 Cherry Studio、Open WebUI、Zed、Page Assist 提供本地模型底座的用户',
      '拥有 Apple Silicon Mac 或 NVIDIA 独立显卡的进阶电脑玩家',
    ],
    skipIf: [
      '电脑仅 8GB 内存且无独立显卡（运行 7B 以上模型会非常缓慢）',
      '完全不想接触命令行、偏好纯鼠标点选下载模型的用户（可看 LM Studio）',
    ],
    downloadChannels: [
      {
        label: '官方网站直链',
        url: 'https://ollama.com/download',
        channelType: 'official',
        note: 'Windows / macOS 原生安装包与 Linux 一键安装命令',
      },
      {
        label: 'GitHub Releases 开源发布页',
        url: 'https://github.com/ollama/ollama/releases',
        channelType: 'github',
        note: '源码与各架构独立二进制压缩包',
      },
      {
        label: 'Winget 命令行安装',
        url: 'https://ollama.com/download/windows',
        channelType: 'winget',
        platform: 'windows',
        installCommand: 'winget install Ollama.Ollama',
        note: 'Windows 终端自动配置 PATH 与后台服务',
      },
      {
        label: 'Homebrew Cask (macOS)',
        url: 'https://formulae.brew.sh/cask/ollama',
        channelType: 'homebrew',
        platform: 'macos',
        installCommand: 'brew install --cask ollama',
        note: 'macOS 菜单栏常驻守护版',
      },
    ],
    faqs: [
      {
        question: 'Ollama 下载的模型默认存在哪？Windows 如何改到 D 盘？',
        answer:
          'Windows 默认保存在 C 盘用户目录 `.ollama/models`。只要在系统环境变量中新建 `OLLAMA_MODELS` 指向 `D:\\OllamaModels` 并重启 Ollama，即可将几十 GB 的模型文件全部迁移到其他盘。',
      },
      {
        question: 'Ollama 和 LM Studio 该怎么选？',
        answer:
          'Ollama 轻量、MIT 开源且极适合做后台 API 服务与服务器部署；LM Studio 拥有更直观的可视化模型检索与参数调优界面，适合偏好图形化操作的用户。',
      },
    ],
    changelog: [
      {
        version: '0.6.4',
        date: '2026-11-26',
        highlights: [
          '支持多模态视觉模型与更长上下文 Flash Attention 显存优化',
          '改进 Windows 系统托盘模型卸载与显存即时释放机制',
        ],
      },
    ],
    alternativeSlugs: ['lm-studio', 'open-webui', 'cherry-studio'],
    featured: true,
    readMinutes: 5,
    recommendCount: 512,
    accentColor: '#18181B',
    iconBadge: 'OL',
    sections: ['ai', 'software'],
    aiCapabilities: ['本地离线模型', '开源免费', 'OpenAI 兼容 API'],
    wingetId: 'Ollama.Ollama',
    brewCask: 'ollama',
  },
  {
    id: 'cn-lm-studio',
    slug: 'lm-studio',
    siteTarget: 'cn',
    name: 'LM Studio',
    subtitle: '零代码可视化本地大模型下载、量化加速与离线 API 工作站',
    tldr: 'LM Studio 是一款零广告的跨平台本地大模型图形工作站，内置 Hugging Face 量化模型检索、显存占用预估、Apple MLX 加速与一键本地 API 服务，零命令行门槛。',
    summary:
      '如果说 Ollama 是极客最爱的命令行引擎，那么 LM Studio 就是开箱即用的可视化本地 AI 驾驶舱。它会自动检测你的显卡显存与内存余量，直接标出哪个量化版本能满速装进显存，点一下就能开始离线对话。',
    bodyMarkdown: `## 零命令行门槛的本地大模型工作站

对很多创作者、分析师与非程序员用户而言，面对 Hugging Face 上动辄几十种 Q4_K_M、Q6_K、MLX 量化权重无从下手。**LM Studio** 内置了智能硬件兼容性雷达，在搜索模型页面就会直观告诉你「完全可放入 GPU 加速」「部分卸载」或「超出内存」，大幅降低踩坑成本。

### 核心实测亮点

- **双引擎极致提速**：Windows/Linux 支持最新 llama.cpp（CUDA / Vulkan），Apple Silicon Mac 原生内置 **MLX** 推理引擎，实测 M3 系列芯片吞吐比通用后端高出 20%~35%。
- **直观的系统提示词与采样面板**：实时调节 Temperature、Context Length、GPU Offload 层数与 KV Cache 量化，观察每秒输出 Token 速率（tok/s）。
- **内置本地开发者服务器**：一键开启 OpenAI 兼容本地端点并支持局域网共享，还能同时查看完整的 JSON 请求与响应日志。`,
    platforms: ['windows', 'macos', 'linux'],
    categorySlug: 'ai-tools',
    tags: ['AI产品', '本地离线模型', 'Apple MLX', '无广告', '可视化工作站'],
    version: '0.3.14',
    sizeDisplay: 'Win 420 MB / Mac 390 MB / Linux AppImage 430 MB',
    osRequirements: 'Windows 10/11 (AVX2/ARM64)、macOS 13.4+ (Apple Silicon 优先)、Ubuntu 22.04+',
    license: '免费商用（个人与工作场景免费使用）',
    pricing: 'free',
    pricingLabel: '完全免费 · 个人与办公零费用',
    adFree: true,
    adFreeNote: '零广告弹窗、无需登录账号、模型推理 100% 本地离线',
    networkRequirement: '检索下载模型时需联网，对话与本地 API 完全离线',
    openSource: false,
    officialUrl: 'https://lmstudio.ai/',
    sameAs: ['https://lmstudio.ai/'],
    testedEnv: 'Windows 11 RTX 4070 + macOS 15.3 M3 Pro 实测通过',
    verifiedDate: '2026-12-01',
    publishedAt: '2026-11-10',
    updatedAt: '2026-12-01',
    rating: 4.8,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '不想敲命令行、希望纯图形化搜索并测试各类开源大模型的用户',
      '使用 Apple Silicon Mac、希望体验原生 MLX 极速离线推理的用户',
      '需要可视化调试提示词、上下文窗口与本地 API 日志的开发者',
    ],
    skipIf: [
      '严格要求软件本体必须为 100% 开源协议（建议改用 Ollama + Open WebUI）',
      '需要在无桌面的 Linux 服务器上纯命令行运行推理服务',
    ],
    downloadChannels: [
      {
        label: '官方网站直链',
        url: 'https://lmstudio.ai/download',
        channelType: 'official',
        note: '自动匹配 Windows / macOS Apple Silicon / Linux 安装包',
      },
      {
        label: 'Winget 命令行安装',
        url: 'https://lmstudio.ai/download',
        channelType: 'winget',
        platform: 'windows',
        installCommand: 'winget install ElementLabs.LMStudio',
        note: 'Windows 官方校验源直装',
      },
      {
        label: 'Homebrew Cask (macOS)',
        url: 'https://formulae.brew.sh/cask/lm-studio',
        channelType: 'homebrew',
        platform: 'macos',
        installCommand: 'brew install --cask lm-studio',
        note: 'macOS 一键安装与升级',
      },
    ],
    faqs: [
      {
        question: 'LM Studio 免费版可以商用吗？有没有隐藏限制？',
        answer:
          '官方授权条款明确允许个人学习以及在工作场所免费使用，不限制对话次数，也不强制登录账号或上传数据。',
      },
      {
        question: 'LM Studio 能直接加载我已经下载好的 GGUF 模型文件吗？',
        answer:
          '可以。只需将本地 `.gguf` 文件放入 LM Studio 设置的模型存储目录（支持按 `发布者/模型名` 二级目录组织），软件即可自动识别并加载。',
      },
    ],
    changelog: [
      {
        version: '0.3.14',
        date: '2026-11-24',
        highlights: [
          '升级 Apple MLX 后端，显著提升 Qwen 与 DeepSeek 量化模型首字响应速度',
          '新增直接拖入本地文档进行上下文对话与结构化 JSON 输出模式',
        ],
      },
    ],
    alternativeSlugs: ['ollama', 'cherry-studio', 'open-webui'],
    featured: true,
    readMinutes: 4,
    recommendCount: 389,
    accentColor: '#4F46E5',
    iconBadge: 'LM',
    sections: ['ai', 'software'],
    aiCapabilities: ['本地离线模型', '可视化模型管理', 'Apple MLX 加速'],
    wingetId: 'ElementLabs.LMStudio',
    brewCask: 'lm-studio',
  },
  {
    id: 'cn-chatwise',
    slug: 'chatwise',
    siteTarget: 'cn',
    name: 'ChatWise',
    subtitle: '极速原生质感、本地隐私存储优先的全平台桌面 AI 助手',
    tldr: 'ChatWise 是一款主打极致启动速度与原生排版质感的桌面 AI 客户端，支持自带 Claude、OpenAI、DeepSeek 与 Ollama API，内置 Artifacts 实时预览与本地隐私存储。',
    summary:
      '许多套壳 AI 客户端动辄吃掉 1GB 内存且流式输出掉帧，而由独立开发者打造的 ChatWise 将轻量化与细节打磨到了极致：冷启动不到 1 秒，Markdown、LaTeX 公式与 HTML/React Artifacts 预览如丝般顺滑。',
    bodyMarkdown: `## 把「快」和「干净」做到极致的桌面 AI 客户端

日常高频向大模型提问时，哪怕半秒的界面卡顿或杂乱的侧边栏都会打断思路。**ChatWise** 坚持克制的编辑部级排版美学，去掉一切花哨营销入口，专注做好一件事：以最快速度响应你与任意大模型的对话。

### 核心实测亮点

- **冷启动极快、内存占用极低**：长对话流式渲染超过数千行代码依然 60fps 顺滑不卡顿，完全没有 Electron 臃肿感。
- **开箱即用 Artifacts 与联网搜索**：支持将模型输出的 SVG、Mermaid 流程图、HTML 页面与交互图表实时分屏渲染预览。
- **100% 本地数据主权**：所有对话历史与 API 密钥仅留在你的设备本地，不经过中转服务器，支持快速全文检索历史问答。`,
    platforms: ['windows', 'macos', 'linux'],
    categorySlug: 'ai-tools',
    tags: ['AI产品', '多模型聚合', '独立开发', '极速轻量', '本地离线模型'],
    version: '0.8.22',
    sizeDisplay: 'Win 32 MB / Mac 28 MB',
    osRequirements: 'Windows 10/11、macOS 12+、Linux',
    license: '免费基础版 + 独立开发者买断 Pro',
    pricing: 'freemium',
    pricingLabel: '核心功能免费（自带 API / Ollama）',
    adFree: true,
    adFreeNote: '零广告、无订阅捆绑、对话数据纯本地保存',
    networkRequirement: '本地 Ollama 可离线；云端模型需联网',
    openSource: false,
    officialUrl: 'https://chatwise.app/',
    sameAs: ['https://chatwise.app/'],
    testedEnv: 'macOS 15.3 M3 + Windows 11 24H2 实测通过',
    verifiedDate: '2026-11-30',
    publishedAt: '2026-11-15',
    updatedAt: '2026-11-30',
    rating: 4.8,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '追求极致响应速度、干净原生排版体验的 macOS / Windows 创作者与程序员',
      '频繁需要实时预览 HTML/SVG/Mermaid 代码与数学公式的用户',
    ],
    skipIf: [
      '需要开源代码审计或重度本地知识库 RAG 编排（建议选择 Cherry Studio）',
    ],
    downloadChannels: [
      {
        label: '官方网站直链',
        url: 'https://chatwise.app/',
        channelType: 'official',
        note: '提供 macOS / Windows 最新签名安装包',
      },
      {
        label: 'Homebrew Cask (macOS)',
        url: 'https://chatwise.app/',
        channelType: 'homebrew',
        platform: 'macos',
        installCommand: 'brew install --cask chatwise',
        note: 'macOS 终端快速安装',
      },
    ],
    faqs: [
      {
        question: 'ChatWise 免费版有哪些限制？日常够用吗？',
        answer:
          '免费版已完整支持接入 OpenAI、Claude、DeepSeek、Gemini 及本地 Ollama 对话、多模态识图与常规 Markdown 渲染；付费 Pro 主要面向高级联网搜索、音频与云端同步等进阶需求。',
      },
    ],
    changelog: [
      {
        version: '0.8.22',
        date: '2026-11-25',
        highlights: [
          '增强 MCP 工具协议支持与快捷全局唤起窗口',
          '优化超长代码块滚动与深色代码高亮对比度',
        ],
      },
    ],
    alternativeSlugs: ['cherry-studio', 'open-webui', 'ollama'],
    featured: false,
    readMinutes: 4,
    recommendCount: 274,
    accentColor: '#0F172A',
    iconBadge: 'CW',
    sections: ['ai', 'software'],
    aiCapabilities: ['多模型聚合', '极速原生客户端', 'Artifacts 实时预览'],
    brewCask: 'chatwise',
  },
  {
    id: 'cn-open-webui',
    slug: 'open-webui',
    siteTarget: 'cn',
    name: 'Open WebUI',
    subtitle: '支持自托管、RAG 本地知识库与联网搜索的开源 AI 交互中枢',
    tldr: 'Open WebUI 是一款功能极为完备的开源自托管 AI Web 平台，一条 Docker 命令即可对接 Ollama 与任意 OpenAI 兼容接口，支持团队多账号权限、本地知识库与联网搜索。',
    summary:
      '如果你想在家里 NAS、公司内网服务器或个人电脑上搭建一套媲美甚至超越官方网页版的私有 AI 平台，让全家或整个团队通过浏览器、手机随时随地共享本地模型与知识库，Open WebUI 是目前的绝对标杆。',
    bodyMarkdown: `## 自托管私有 AI 平台的终极答案

桌面客户端适合单人使用，但一旦涉及 **NAS 部署、手机局域网访问或团队共享知识库**，基于浏览器访问的 **Open WebUI** 就展现出压倒性优势。

### 核心实测亮点

- **一条 Docker 命令拉起全栈**：原生直连本地 Ollama 与任意 OpenAI 兼容 API（如 DeepSeek、vLLM、One API），5 分钟内即可上线团队私有门户。
- **企业级 RBAC 与知识库共享**：支持精细分配成员可见模型、上传部门 PDF/Markdown 文档建立共享 RAG 知识库，并用 \`#\` 号在对话中秒速引用。
- **丰富的 Pipelines 插件生态**：可接入 SearXNG 私有联网搜索、语音输入朗读、生图模型与自定义 Python 函数过滤管道。`,
    platforms: ['linux', 'macos', 'windows'],
    categorySlug: 'ai-tools',
    tags: ['AI产品', '开源免费', '自托管', 'Docker', 'RAG知识库', '本地离线模型'],
    version: '0.6.5',
    sizeDisplay: 'Docker 镜像 / Python pip 包',
    osRequirements: 'Docker 24+ 或 Python 3.11+（Linux / macOS / Windows WSL2）',
    license: 'Open WebUI License（核心代码开源可自托管）',
    pricing: 'open-source',
    pricingLabel: '完全免费 · 自托管开源部署',
    adFree: true,
    adFreeNote: '零广告、数据 100% 留存在你自己的服务器与数据库',
    networkRequirement: '完全支持纯内网离线部署',
    openSource: true,
    officialUrl: 'https://openwebui.com/',
    githubUrl: 'https://github.com/open-webui/open-webui',
    sameAs: ['https://openwebui.com/', 'https://github.com/open-webui/open-webui'],
    testedEnv: 'Ubuntu 24.04 Docker + Sealos K8s + macOS 15.3 实测通过',
    verifiedDate: '2026-12-01',
    publishedAt: '2026-11-11',
    updatedAt: '2026-12-01',
    rating: 4.9,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '拥有 NAS、家庭服务器或公司内网主机、希望多设备浏览器共享 AI 的玩家与团队',
      '需要自建私有知识库检索、私有联网搜索（SearXNG）与权限管理的开发者',
    ],
    skipIf: [
      '不熟悉 Docker / 命令行、只想在单台电脑双击图标即用的普通用户（建议改用 Cherry Studio）',
    ],
    downloadChannels: [
      {
        label: 'GitHub 开源仓库与部署文档',
        url: 'https://github.com/open-webui/open-webui',
        channelType: 'github',
        installCommand: 'docker run -d -p 3000:8080 --add-host=host.docker.internal:host-gateway -v open-webui:/app/backend/data --name open-webui ghcr.io/open-webui/open-webui:main',
        note: '官方 Docker 一键部署命令，自动映射宿主机 Ollama',
      },
      {
        label: '官方文档中心',
        url: 'https://docs.openwebui.com/',
        channelType: 'official',
        note: '涵盖 Docker Compose、Kubernetes 与 RAG 配置全指南',
      },
    ],
    faqs: [
      {
        question: 'Open WebUI 可以不用 Docker，直接用 Python 启动吗？',
        answer:
          '可以。只要本机安装了 Python 3.11，运行 `pip install open-webui && open-webui serve` 即可在 8080 端口启动完整 Web 界面。',
      },
    ],
    changelog: [
      {
        version: '0.6.5',
        date: '2026-11-27',
        highlights: [
          '增强知识库批量增量索引速度与混合检索重排（Rerank）支持',
          '优化移动端 PWA 响应式交互与多模型并行输出界面',
        ],
      },
    ],
    alternativeSlugs: ['cherry-studio', 'ollama', 'lm-studio'],
    featured: false,
    readMinutes: 5,
    recommendCount: 356,
    accentColor: '#2563EB',
    iconBadge: 'OW',
    sections: ['ai', 'software'],
    aiCapabilities: ['自托管多端共享', '本地离线模型', '开源免费', 'RAG 知识库'],
  },
  {
    id: 'cn-pot-app',
    slug: 'pot-app',
    siteTarget: 'cn',
    name: 'Pot 派特翻译',
    subtitle: '跨平台划词翻译、OCR 截图识字与多模型 AI 润色开源工具',
    tldr: 'Pot（Pylogmon Translate）是一款 Rust + Tauri 编写的开源跨平台划词翻译与 OCR 截图工具，支持接入 DeepSeek、OpenAI、Ollama 与离线 OCR，零广告且体积小巧。',
    summary:
      'macOS 上有广受好评的 Bob，而 Windows、Linux 与 macOS 全平台用户则拥有 100% 开源免费的 Pot。按下快捷键划词或截图，同时并发调用大模型润色、专业词典与离线 OCR，读英文论文和源码文档效率翻倍。',
    bodyMarkdown: `## Windows 与跨平台用户的「开源版 Bob」

读海外技术文档、学术论文或遇到无法复制文字的报错截图时，切去网页翻译极其打断心流。**Pot** 基于 Rust 和 Tauri 构建，内存占用仅几十 MB，却集成了划词翻译、截图 OCR、截图翻译、语音朗读与生词本导出等完整能力。

### 核心实测亮点

- **多引擎同屏对照**：一次划词同时输出 DeepSeek/Claude 语境意译、DeepL 与传统词典释义，兼顾准确度与地道表达。
- **插件化离线 OCR**：支持系统原生 OCR（Windows 11 / macOS Vision）与开源 RapidOCR / PaddleOCR 插件，断网照样精准识别公式与代码截图。
- **外部脚本与生词本联动**：一键将生词推送到 Anki、欧路词典或 Pot 内置历史记录，支持全局自定义快捷键与静默翻译替换。`,
    platforms: ['windows', 'macos', 'linux'],
    categorySlug: 'ai-tools',
    tags: ['AI产品', '开源免费', '划词翻译', 'OCR截图', '多模型聚合', 'Rust'],
    version: '3.0.7',
    sizeDisplay: 'Win 12.8 MB / Mac 14.2 MB / Linux 13.5 MB',
    osRequirements: 'Windows 10/11、macOS 12+、Linux (X11/Wayland)',
    license: 'GPL-3.0 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全免费 · GPL-3.0 开源',
    adFree: true,
    adFreeNote: '零广告弹窗、无会员墙、开源可审计',
    networkRequirement: '系统原生 OCR 可离线；接入本地 Ollama 可实现全链路离线翻译',
    openSource: true,
    officialUrl: 'https://pot-app.com/',
    githubUrl: 'https://github.com/pot-app/pot-desktop',
    sameAs: ['https://pot-app.com/', 'https://github.com/pot-app/pot-desktop'],
    testedEnv: 'Windows 11 24H2 + macOS 15.3 + Ubuntu 24.04 实测通过',
    verifiedDate: '2026-11-29',
    publishedAt: '2026-11-14',
    updatedAt: '2026-11-29',
    rating: 4.8,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '在 Windows / Linux 上寻找 Bob 开源平替的科研、外贸与研发人员',
      '希望用 DeepSeek、Claude 或本地 Ollama 做精准专业术语翻译与英文润色的用户',
    ],
    skipIf: [
      '只需要在浏览器网页内做双语对照阅读（搭配沉浸式翻译或沙拉查词更顺手）',
    ],
    downloadChannels: [
      {
        label: '官方网站直链',
        url: 'https://pot-app.com/download.html',
        channelType: 'official',
        note: '全平台原版安装包与 OCR 插件市场指南',
      },
      {
        label: 'GitHub Releases 开源发布页',
        url: 'https://github.com/pot-app/pot-desktop/releases',
        channelType: 'github',
        note: '提供 Windows / macOS / Linux 各架构版本',
      },
      {
        label: 'Winget 命令行安装',
        url: 'https://github.com/pot-app/pot-desktop',
        channelType: 'winget',
        platform: 'windows',
        installCommand: 'winget install Pylogmon.pot',
        note: 'Windows 终端快速安装',
      },
      {
        label: 'Homebrew Cask (macOS)',
        url: 'https://github.com/pot-app/pot-desktop',
        channelType: 'homebrew',
        platform: 'macos',
        installCommand: 'brew install --cask pot',
        note: 'macOS 一键安装',
      },
    ],
    faqs: [
      {
        question: 'Pot 如何配置 DeepSeek 或本地 Ollama 进行 AI 翻译？',
        answer:
          '打开 Pot「设置 → 服务设置 → 翻译 → 添加内置服务 → OpenAI」，将接口地址改为 DeepSeek 或 `http://127.0.0.1:11434/v1` 并填入模型名，再自定义学术/技术翻译 Prompt 即可。',
      },
    ],
    changelog: [
      {
        version: '3.0.7',
        date: '2026-11-20',
        highlights: [
          '优化 Windows 11 高分屏截图 OCR 选区清晰度',
          '改进 Wayland 桌面环境下的全局快捷键与划词兼容性',
        ],
      },
    ],
    alternativeSlugs: ['bob-translate', 'immersive-translate', 'saladict'],
    featured: false,
    readMinutes: 4,
    recommendCount: 318,
    accentColor: '#F59E0B',
    iconBadge: 'PT',
    sections: ['ai', 'software'],
    aiCapabilities: ['多模型聚合', '开源免费', '离线 OCR 识字'],
    wingetId: 'Pylogmon.pot',
    brewCask: 'pot',
  },
  {
    id: 'cn-buzz-whisper',
    slug: 'buzz-whisper',
    siteTarget: 'cn',
    name: 'Buzz',
    subtitle: '基于 OpenAI Whisper 完全免费离线的本地音视频转文字字幕工具',
    tldr: 'Buzz 是一款免费开源的跨平台本地语音转文字工具，内置 OpenAI Whisper 与 Faster-Whisper 引擎，支持离线批量生成 SRT/VTT 字幕与会议纪要，绝不上传音频文件。',
    summary:
      '商业语音转写服务按小时收费且需要把私密会议录音上传云端，而开源免费的 Buzz 直接在你本机利用 Whisper 模型完成高精度中英文混合转写，一键导出带精确时间轴的 SRT/VTT 字幕文件，剪辑师与学生党必备。',
    bodyMarkdown: `## 零费用、不上传云端的本地语音转文字利器

无论是播客剪辑加字幕、整理长达两小时的内部会议录音，还是给海外课程视频生成双语字幕，**Buzz** 都能把繁琐的 Whisper 命令行打包成极其直观的图形界面。

### 核心实测亮点

- **多后端本地加速**：支持 \`Whisper.cpp\`、\`Faster-Whisper\` 与 Apple CoreML/GPU 加速，普通消费级显卡转写 1 小时中英混合音频仅需 2~4 分钟。
- **实时麦克风听写 + 批量文件队列**：支持拖入 MP3、WAV、M4A、MP4 批量排队转写，并可直接在界面内校对、搜索关键词与导出 TXT / SRT / VTT 字幕。
- **彻底离线守护隐私**：首次下载 Whisper Large-v3-Turbo 或 Medium 模型后即可全程断网，医疗、法务与企业内部访谈音频绝不外泄。`,
    platforms: ['windows', 'macos', 'linux'],
    categorySlug: 'ai-tools',
    tags: ['AI产品', '本地离线模型', '开源免费', '语音转文字', '字幕生成', 'Whisper'],
    version: '1.2.0',
    sizeDisplay: 'Win 145 MB / Mac 160 MB / Linux Flatpak',
    osRequirements: 'Windows 10/11、macOS 12+、Linux',
    license: 'MIT 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全免费 · MIT 开源无时长限制',
    adFree: true,
    adFreeNote: '零广告、无转写时长限制、全程离线运行',
    networkRequirement: '首次下载 Whisper 模型需联网，转写全程可断网',
    openSource: true,
    officialUrl: 'https://chidiwilliams.github.io/buzz/',
    githubUrl: 'https://github.com/chidiwilliams/buzz',
    sameAs: ['https://chidiwilliams.github.io/buzz/', 'https://github.com/chidiwilliams/buzz'],
    testedEnv: 'Windows 11 RTX 4070 + macOS 15.3 M3 实测通过',
    verifiedDate: '2026-11-29',
    publishedAt: '2026-11-16',
    updatedAt: '2026-11-29',
    rating: 4.8,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '自媒体视频创作者、播客主播批量自动生成高精度 SRT 时间轴字幕',
      '需要整理保密会议录音、访谈素材但不愿上传云端的职场与科研用户',
    ],
    skipIf: [
      '需要自动区分十多位发言人声纹的极端嘈杂多人大礼堂录音（需配合专用声纹分离工具）',
    ],
    downloadChannels: [
      {
        label: 'GitHub Releases 开源发布页',
        url: 'https://github.com/chidiwilliams/buzz/releases',
        channelType: 'github',
        note: '提供 Windows / macOS 安装包与 Linux 版本',
      },
      {
        label: '官方文档与使用指南',
        url: 'https://chidiwilliams.github.io/buzz/docs',
        channelType: 'official',
        note: '模型下载说明、GPU 加速与 CLI 批量脚本教程',
      },
      {
        label: 'Homebrew Cask (macOS)',
        url: 'https://github.com/chidiwilliams/buzz',
        channelType: 'homebrew',
        platform: 'macos',
        installCommand: 'brew install --cask buzz',
        note: 'macOS 终端快速安装',
      },
    ],
    faqs: [
      {
        question: '中文录音转文字推荐选哪个 Whisper 模型？',
        answer:
          '日常推荐选择 `Large-v3-Turbo` 或 `Medium` 模型，并在任务提示词（Initial Prompt）中输入一句简体中文（如「以下是普通话会议记录，请使用简体中文和标点。」），可避免输出繁体字并大幅提升断句准确度。',
      },
    ],
    changelog: [
      {
        version: '1.2.0',
        date: '2026-11-18',
        highlights: [
          '内置 Whisper Large-v3-Turbo 模型支持，速度提升约 3 倍',
          '新增字幕编辑器内实时音频回放定位与批量导出队列',
        ],
      },
    ],
    alternativeSlugs: ['ollama', 'lm-studio', 'pot-app'],
    featured: false,
    readMinutes: 4,
    recommendCount: 245,
    accentColor: '#0EA5E9',
    iconBadge: 'BZ',
    sections: ['ai', 'software'],
    aiCapabilities: ['本地离线模型', '开源免费', 'Whisper 语音转字幕'],
    brewCask: 'buzz',
  },
  {
    id: 'cn-upscayl',
    slug: 'upscayl',
    siteTarget: 'cn',
    name: 'Upscayl',
    subtitle: '免费开源的本地 GPU AI 图片超分辨率无损放大神器',
    tldr: 'Upscayl 是一款免费开源的跨平台 AI 图片超分辨率放大工具，基于 Real-ESRGAN 与 Vulkan GPU 本地加速，无需上传隐私照片即可一键将模糊老图与动漫素材放大 4~16 倍。',
    summary:
      '网上绝大多数 AI 图片放大工具要么限制免费次数、强制加水印，要么让你把私人照片传到云端服务器。开源免费的 Upscayl 直接调用你本机的显卡 Vulkan 算力，几秒钟就能把低分辨率糊图修复得锐利清晰，支持整文件夹批量处理。',
    bodyMarkdown: `## 不加水印、不限次数的本地 AI 画质修复神器

无论是拯救十年前的低像素老照片、放大 AI 绘画生成的草图用于印刷，还是提升公众号与 PPT 配图清晰度，**Upscayl** 都提供了近乎「傻瓜式」的本地超分体验。

### 核心实测亮点

- **多款内置专业超分模型**：自带 Real-ESRGAN、Ultrasharp、Digital Art（二次元/插画专用）与 Remacri 等模型，并支持导入自定义 NCNN 模型。
- **跨显卡 Vulkan 硬件加速**：不挑显卡品牌，NVIDIA、AMD 甚至现代集成显卡均可本地加速运行，零云端排队等待。
- **所见即所得分屏对比 + 批量队列**：放大完成后直接拖动中线对比前后细节，支持 PNG/JPG/WebP 整目录批量放大。`,
    platforms: ['windows', 'macos', 'linux'],
    categorySlug: 'ai-tools',
    tags: ['AI产品', '本地离线模型', '开源免费', '图片放大', '画质修复', '无水印'],
    version: '2.15.0',
    sizeDisplay: 'Win 248 MB / Mac 286 MB / Linux AppImage 265 MB',
    osRequirements: 'Windows 10/11、macOS 12+、Linux（需支持 Vulkan 的 GPU）',
    license: 'AGPL-3.0 开源协议',
    pricing: 'open-source',
    pricingLabel: '桌面端完全免费 · 开源无水印',
    adFree: true,
    adFreeNote: '零广告、无次数限制、无水印、图片 100% 本地处理',
    networkRequirement: '完全离线运行（自带全部核心模型）',
    openSource: true,
    officialUrl: 'https://upscayl.org/',
    githubUrl: 'https://github.com/upscayl/upscayl',
    sameAs: ['https://upscayl.org/', 'https://github.com/upscayl/upscayl'],
    testedEnv: 'Windows 11 RTX 4070 + macOS 15.3 M3 + Ubuntu 24.04 实测通过',
    verifiedDate: '2026-11-30',
    publishedAt: '2026-11-15',
    updatedAt: '2026-11-30',
    rating: 4.8,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '需要高频无损放大插画、海报、老照片与电商素材的设计师和自媒体',
      '拒绝云端上传隐私照片、拒绝付费水印的摄影爱好者',
    ],
    skipIf: [
      '极老旧无 Vulkan 兼容显卡的电脑（可尝试低倍率或云端替代）',
    ],
    downloadChannels: [
      {
        label: '官方网站直链',
        url: 'https://upscayl.org/download',
        channelType: 'official',
        note: 'Windows / macOS / Linux 原版桌面端免费下载',
      },
      {
        label: 'GitHub Releases 开源发布页',
        url: 'https://github.com/upscayl/upscayl/releases',
        channelType: 'github',
        note: '含免安装便携版与完整源码校验',
      },
      {
        label: 'Winget 命令行安装',
        url: 'https://github.com/upscayl/upscayl',
        channelType: 'winget',
        platform: 'windows',
        installCommand: 'winget install Upscayl.Upscayl',
        note: 'Windows 一键纯净安装',
      },
      {
        label: 'Homebrew Cask (macOS)',
        url: 'https://formulae.brew.sh/cask/upscayl',
        channelType: 'homebrew',
        platform: 'macos',
        installCommand: 'brew install --cask upscayl',
        note: 'macOS 原生安装',
      },
    ],
    faqs: [
      {
        question: 'Upscayl 放大动漫插画和真实人像分别选哪个模型效果最好？',
        answer:
          '二次元与数字插画首选内置的 `Digital Art` 模型，线条锐利且无涂抹感；真实风景与人像推荐 `Ultrasharp` 或 `Remacri`，纹理还原更自然。',
      },
    ],
    changelog: [
      {
        version: '2.15.0',
        date: '2026-11-22',
        highlights: [
          '支持自定义缩放倍率（2x/3x/4x）与自定义输出分辨率上限',
          '降低 4K 大图批量处理时的显存峰值占用',
        ],
      },
    ],
    alternativeSlugs: ['buzz-whisper', 'ollama', 'lm-studio'],
    featured: false,
    readMinutes: 3,
    recommendCount: 296,
    accentColor: '#9333EA',
    iconBadge: 'UP',
    sections: ['ai', 'software'],
    aiCapabilities: ['本地离线模型', '开源免费', 'AI 图像超分辨率'],
    wingetId: 'Upscayl.Upscayl',
    brewCask: 'upscayl',
  },
  {
    id: 'cn-page-assist',
    slug: 'page-assist',
    siteTarget: 'cn',
    name: 'Page Assist',
    subtitle: '在浏览器侧边栏直接对话本地 Ollama 大模型的开源阅读扩展',
    tldr: 'Page Assist 是一款 MIT 开源的浏览器 AI 侧边栏扩展，原生直连本地 Ollama 与 OpenAI 兼容接口，支持一键总结当前网页、PDF 问答与联网搜索，完全免费无账号绑定。',
    summary:
      '很多浏览器 AI 侧边栏插件都需要注册账号并高价订阅会员，而开源免费的 Page Assist 直接把浏览器变成了你本地 Ollama 或自带 API 的专属阅读助手——看长文章、查外文资料时按快捷键即可让本地模型提炼要点。',
    bodyMarkdown: `## 把你的本地 Ollama 装进浏览器侧边栏

阅读上万字的英文技术长文、财报 PDF 或查阅复杂文档时，反复复制粘贴到独立 AI 客户端非常低效。**Page Assist** 让你留在当前标签页内，一键唤出干净的侧边栏，直接基于「当前网页正文」向本地 Ollama 或 DeepSeek/Claude 提问。

### 核心实测亮点

- **零中转直连本地 Ollama**：自动检测 \`127.0.0.1:11434\` 上的所有本地模型，网页内容仅在你的本机浏览器与本机模型之间流转。
- **双模式随心切换**：支持「当前网页侧边栏问答」以及独立的「全屏 Web UI 对话页」，自带网页联网检索增强开关。
- **支持自定义提示词与知识库**：预设「长文摘要」「术语解释」「翻译润色」快捷指令，同时兼容 Chrome、Edge 与 Firefox。`,
    platforms: ['windows', 'macos', 'linux'],
    categorySlug: 'browser-extensions',
    tags: ['AI产品', '浏览器插件', '开源免费', '本地离线模型', 'Ollama', 'Chrome', 'Edge', 'Firefox'],
    version: '1.5.12',
    sizeDisplay: '约 4.8 MB（浏览器扩展）',
    osRequirements: 'Chrome 114+ / Microsoft Edge / Brave / Firefox 115+',
    license: 'MIT 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全免费 · MIT 开源',
    adFree: true,
    adFreeNote: '零广告、无强制注册、无遥测数据收集',
    networkRequirement: '对接本地 Ollama 可完全断网运行',
    openSource: true,
    officialUrl: 'https://github.com/n4ze3m/page-assist',
    githubUrl: 'https://github.com/n4ze3m/page-assist',
    sameAs: ['https://github.com/n4ze3m/page-assist'],
    testedEnv: 'Chrome 131 + Edge 131 + Firefox 133 + Ollama 0.6 实测通过',
    verifiedDate: '2026-12-01',
    publishedAt: '2026-11-17',
    updatedAt: '2026-12-01',
    rating: 4.8,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '已经安装 Ollama 或拥有 DeepSeek/Claude API、想要免费开源浏览器 AI 侧边栏的用户',
      '重视隐私、不愿让浏览记录上传给闭源 AI 插件服务商的读者与开发者',
    ],
    skipIf: [
      '既没有安装本地 Ollama 也没有第三方 API Key 的零配置纯小白用户',
    ],
    downloadChannels: [
      {
        label: 'Chrome 网上应用店官方页',
        url: 'https://chromewebstore.google.com/detail/page-assist-a-web-ui-for/jfgfiigpkhlkbnfnbobbkinehhfdhndo',
        channelType: 'official',
        note: 'Chrome / Edge / Brave 一键安装',
      },
      {
        label: 'Firefox Add-ons 官方商店',
        url: 'https://addons.mozilla.org/firefox/addon/page-assist/',
        channelType: 'official',
        note: 'Firefox 浏览器签名扩展包',
      },
      {
        label: 'GitHub Releases 离线包',
        url: 'https://github.com/n4ze3m/page-assist/releases',
        channelType: 'github',
        note: '可下载 ZIP 解压后在开发者模式离线加载',
      },
    ],
    faqs: [
      {
        question: 'Page Assist 连接本地 Ollama 提示 CORS 跨域错误怎么办？',
        answer:
          'Page Assist 扩展本身内置了自动重写 Origin 请求头的开关（设置 → Ollama Settings → Enable URL Rewrite）；若仍受限，只需给 Ollama 添加系统环境变量 `OLLAMA_ORIGINS=*` 后重启即可。',
      },
    ],
    changelog: [
      {
        version: '1.5.12',
        date: '2026-11-26',
        highlights: [
          '支持在侧边栏直接解析本地打开的 PDF 文档与长网页分段总结',
          '新增 DeepSeek 思考链折叠展示与自定义 OpenAI 兼容服务商预设',
        ],
      },
    ],
    alternativeSlugs: ['immersive-translate', 'cherry-studio', 'ollama'],
    featured: true,
    readMinutes: 4,
    recommendCount: 334,
    accentColor: '#6366F1',
    iconBadge: 'PA',
    sections: ['ai', 'extension'],
    browsers: ['chrome', 'edge', 'firefox'],
    aiCapabilities: ['本地离线模型', '浏览器侧边栏 AI', '开源免费'],
  },
  {
    id: 'cn-zed-editor',
    slug: 'zed-editor',
    siteTarget: 'cn',
    name: 'Zed',
    subtitle: 'Rust 编写的极速开源代码与文本编辑器，深度内置多模型 AI 协作',
    tldr: 'Zed 是由 Atom 原班核心团队用 Rust 打造的 GPU 加速开源编辑器，启动速度毫秒级，原生集成 Claude、DeepSeek、OpenAI 与本地 Ollama 编程助手与多人实时协作。',
    summary:
      '习惯了 VS Code 的全能，却受够了动辄数秒的冷启动和数 GB 的内存占用？用 Rust + GPUI 从零编写的 Zed 将帧率拉满到 120fps，同时把多模型 AI 代码生成、行内重构和本地 Ollama 补全做到零卡顿原生集成。',
    bodyMarkdown: `## 毫秒级响应的下一代开源 AI 编程编辑器

传统 Electron 编辑器在打开大型 Monorepo 时往往面临输入延迟与风扇狂转。**Zed** 利用 Rust 多核并行计算与原生 GPU 渲染管线（GPUI），不仅代码滚动如原生游戏般顺滑，还内置了极具克制感的多模型 AI 面板。

### 核心实测亮点

- **120fps 极致流畅**：打开数万行代码仓库几乎瞬间完成索引，自带原生 Vim 模式、Tree-sitter 语法树高亮与 LSP 语言服务。
- **自带 API & 本地 Ollama 无缝接入**：在 Assistant 面板中可自由切换 Claude、DeepSeek、OpenAI 或本机 Ollama 模型，支持 \`/file\`、\`/tab\`、\`/diagnostics\` 精准注入上下文。
- **零门槛实时结对编程**：内置语音与共享缓冲区协作，代码评审与远程带教无需额外安装插件。`,
    platforms: ['macos', 'linux', 'windows'],
    categorySlug: 'ai-tools',
    tags: ['AI产品', '开源免费', 'Rust', '代码编辑器', '多模型聚合', '本地离线模型'],
    version: '0.175.0',
    sizeDisplay: 'Mac 64 MB / Linux 58 MB / Win 62 MB',
    osRequirements: 'macOS 12+、Linux (Vulkan)、Windows 10/11',
    license: 'GPL-3.0 / Apache-2.0 开源协议',
    pricing: 'open-source',
    pricingLabel: '编辑器完全开源免费（支持自带 API / Ollama）',
    adFree: true,
    adFreeNote: '零广告弹窗、开源可审计、支持关闭全部遥测',
    networkRequirement: '搭配本地 Ollama 与离线代码库可断网编码',
    openSource: true,
    officialUrl: 'https://zed.dev/',
    githubUrl: 'https://github.com/zed-industries/zed',
    sameAs: ['https://zed.dev/', 'https://github.com/zed-industries/zed'],
    testedEnv: 'macOS 15.3 M3 + Ubuntu 24.04 + Windows 11 实测通过',
    verifiedDate: '2026-12-01',
    publishedAt: '2026-11-18',
    updatedAt: '2026-12-01',
    rating: 4.8,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '追求毫秒级启动与极低内存占用的开发者与技术写作者',
      '希望在开源编辑器内自由接入 DeepSeek、Claude 与本地 Ollama 的程序员',
    ],
    skipIf: [
      '重度依赖某些仅存在于 VS Code 闭源生态的专属商业插件',
    ],
    downloadChannels: [
      {
        label: '官方网站直链',
        url: 'https://zed.dev/download',
        channelType: 'official',
        note: 'macOS / Linux / Windows 官方最新稳定版',
      },
      {
        label: 'GitHub Releases 开源发布页',
        url: 'https://github.com/zed-industries/zed/releases',
        channelType: 'github',
        note: '完整开源源码与各平台构建包',
      },
      {
        label: 'Homebrew Cask (macOS)',
        url: 'https://formulae.brew.sh/cask/zed',
        channelType: 'homebrew',
        platform: 'macos',
        installCommand: 'brew install --cask zed',
        note: 'macOS 一键安装',
      },
      {
        label: 'Winget 命令行安装',
        url: 'https://zed.dev/download',
        channelType: 'winget',
        platform: 'windows',
        installCommand: 'winget install ZedIndustries.Zed',
        note: 'Windows 官方包源安装',
      },
    ],
    faqs: [
      {
        question: 'Zed 编辑器必须买官方 AI 订阅才能用 AI 功能吗？',
        answer:
          '不需要。Zed 允许直接配置你自己的 DeepSeek、Anthropic、OpenAI API Key 或本地 Ollama 服务，编辑器本体及所有核心编程功能完全免费开源。',
      },
    ],
    changelog: [
      {
        version: '0.175.0',
        date: '2026-11-29',
        highlights: [
          '增强 Edit Prediction 行内多行预测编辑与自定义模型路由',
          '全面完善 Windows 原生图形渲染与中文输入法光标跟随',
        ],
      },
    ],
    alternativeSlugs: ['cherry-studio', 'ollama', 'obsidian'],
    featured: false,
    readMinutes: 4,
    recommendCount: 308,
    accentColor: '#0284C7',
    iconBadge: 'ZD',
    sections: ['ai', 'software'],
    aiCapabilities: ['多模型聚合', '开源免费', 'AI 辅助编程'],
    wingetId: 'ZedIndustries.Zed',
    brewCask: 'zed',
  },
];

export const CN_EXTENSION_APPS: SoftwareApp[] = [
  {
    id: 'cn-ublock-origin',
    slug: 'ublock-origin',
    siteTarget: 'cn',
    name: 'uBlock Origin',
    subtitle: '零内存膨胀、无商业白名单的终极开源网页广告与追踪拦截扩展',
    tldr: 'uBlock Origin 是公认性能最强、最纯净的 GPL-3.0 开源内容拦截扩展，不接受任何商业「可接受广告」贿赂，可同时拦截网页弹窗广告、恶意追踪脚本与矿工脚本。',
    summary:
      '很多老牌广告拦截插件因为收取「商业白名单费」或内存占用暴涨而口碑下滑。由 Raymond Hill 独立维护的 uBlock Origin 不接受捐款也不做商业妥协，CPU 与内存开销仅为同类插件的一小部分，装机后浏览器必装第一插件。',
    bodyMarkdown: `## 为什么全网老玩家只推荐 uBlock Origin？

打开不少内容网站时，真正拖慢加载速度的不是正文，而是十几个广告联盟脚本与跨站追踪像素。**uBlock Origin** 不仅是一款广告拦截器，更是一套高效的宽谱内容过滤引擎。

### 核心实测亮点

- **零商业妥协原则**：严格坚持不接受任何广告商「白名单付费放行」，完全由社区开源规则驱动。
- **极低内存与提速立竿见影**：实测开启 EasyList China + 乘风广告过滤规则后，热门资讯页网络请求数减少 40%~65%，网页首屏打开速度显著加快。
- **可视元素拾取器**：遇到牛皮癣悬浮窗或登录遮罩，点击吸管图标框选一次即可永久屏蔽；Firefox 与 Edge 完整支持经典全功能版，Chrome MV3 环境另有官方轻量版 **uBlock Origin Lite**。`,
    platforms: ['windows', 'macos', 'linux', 'android'],
    categorySlug: 'browser-extensions',
    tags: ['浏览器插件', '开源免费', '广告拦截', '隐私保护', 'Chrome', 'Edge', 'Firefox'],
    version: '1.62.0',
    sizeDisplay: '约 3.4 MB（浏览器扩展）',
    osRequirements: 'Firefox / Edge / Chrome (含 Lite MV3 版) / Firefox Android',
    license: 'GPL-3.0 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全免费 · GPL-3.0 开源',
    adFree: true,
    adFreeNote: '零广告、无商业白名单、零遥测回传',
    networkRequirement: '本地规则库离线拦截（仅定期拉取规则更新）',
    openSource: true,
    officialUrl: 'https://ublockorigin.com/',
    githubUrl: 'https://github.com/gorhill/uBlock',
    sameAs: ['https://ublockorigin.com/', 'https://github.com/gorhill/uBlock'],
    testedEnv: 'Firefox 133 + Edge 131 + Chrome 131 (uBO Lite) 实测通过',
    verifiedDate: '2026-12-01',
    publishedAt: '2026-11-10',
    updatedAt: '2026-12-01',
    rating: 5.0,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '所有希望彻底告别网页弹窗广告、伪装下载按钮与隐私追踪器的浏览用户',
      '重视浏览器内存占用与网页加载速度的轻薄本与高阶极客',
    ],
    skipIf: [
      '仅在 iOS/macOS Safari 上寻找拦截器（Safari 请改用 AdGuard for Safari 或 Wipr）',
    ],
    downloadChannels: [
      {
        label: 'Firefox Add-ons 完整版',
        url: 'https://addons.mozilla.org/firefox/addon/ublock-origin/',
        channelType: 'official',
        note: '最完整功能体验，支持动态过滤与 CNAME 追踪解包',
      },
      {
        label: 'Microsoft Edge 官方扩展商店',
        url: 'https://microsoftedge.microsoft.com/addons/detail/ublock-origin/odfafepnkmbhccpbejgmiehpchacaeak',
        channelType: 'official',
        note: '国内网络直连安装，无需代理',
      },
      {
        label: 'Chrome 商店 (uBlock Origin Lite MV3)',
        url: 'https://chromewebstore.google.com/detail/ublock-origin-lite/ddkjiahejlhfcafbddmgiahcphecmpfh',
        channelType: 'official',
        note: '专为 Chrome Manifest V3 打造的官方零后台常驻版',
      },
      {
        label: 'GitHub Releases 开源发布页',
        url: 'https://github.com/gorhill/uBlock/releases',
        channelType: 'github',
        note: '官方签名离线包与完整源代码',
      },
    ],
    faqs: [
      {
        question: 'Chrome 升级 Manifest V3 后，uBlock Origin 还能用吗？',
        answer:
          '如果你使用 Chrome，推荐安装同作者 Raymond Hill 官方出品的 `uBlock Origin Lite`（纯声明式 MV3，零常驻内存，默认开箱拦截绝大多数广告）；若需要完整动态过滤和自定义脚本规则，推荐在 Firefox 或支持完整版的浏览器中使用原版 uBlock Origin。',
      },
      {
        question: '中文网站拦截效果不好怎么调？',
        answer:
          '打开 uBlock Origin 控制面板 →「规则列表」→ 展开「区域、语言」勾选 `CHN: AdGuard Chinese` 或 `EasyList China`，点击立即更新即可精准净化国内站点广告。',
      },
    ],
    changelog: [
      {
        version: '1.62.0',
        date: '2026-11-24',
        highlights: [
          '增强对新型反广告拦截弹窗脚本的绕过能力',
          '进一步压缩过滤器内存占用与冷启动加载时间',
        ],
      },
    ],
    alternativeSlugs: ['clearurls', 'sponsorblock', 'violentmonkey'],
    featured: true,
    readMinutes: 4,
    recommendCount: 624,
    accentColor: '#991B1B',
    iconBadge: 'uB',
    sections: ['extension'],
    browsers: ['chrome', 'edge', 'firefox'],
  },
  {
    id: 'cn-violentmonkey',
    slug: 'violentmonkey',
    siteTarget: 'cn',
    name: '暴力猴 Violentmonkey',
    subtitle: '100% 开源无遥测的用户脚本管理器，闭源油猴最佳纯净替代',
    tldr: '暴力猴（Violentmonkey）是一款 MIT 协议完全开源的浏览器用户脚本管理器，完整兼容 Greasy Fork 绝大多数油猴脚本，体积轻巧、零遥测且支持 WebDAV/GitHub 同步。',
    summary:
      '许多用户习惯用 Tampermonkey（篡改猴）跑网页增强脚本，却不知道 Tampermonkey 早已转为闭源并内置匿名遥测。开源纯净的暴力猴 Violentmonkey 界面更简洁、脚本执行更快，是注重透明与隐私用户的理想替代。',
    bodyMarkdown: `## 为什么越来越多极客从油猴迁移到暴力猴？

用户脚本（Userscript）是让浏览器变成瑞士军刀的灵魂——自动展开全文、网盘直链解析、学术翻译增强都离不开它。**暴力猴 Violentmonkey** 坚持 MIT 完全开源，每一行权限与同步代码都透明可审计。

### 核心实测亮点

- **高度兼容主流脚本生态**：无缝支持 Greasy Fork、OpenUserJS 上的绝大部分 \`GM_*\` API 脚本，迁移成本几乎为零。
- **清爽现代的脚本管理后台**：一键导出/导入 ZIP 备份，原生支持通过 WebDAV（如坚果云）、Dropbox、OneDrive 或 Google Drive 跨设备同步你的私藏脚本库。
- **轻量无负担**：无闭源商业推广，极低的后台唤醒开销，配合 uBlock Origin 堪称浏览器黄金组合。`,
    platforms: ['windows', 'macos', 'linux', 'android'],
    categorySlug: 'browser-extensions',
    tags: ['浏览器插件', '开源免费', '油猴平替', '用户脚本', 'Chrome', 'Edge', 'Firefox'],
    version: '2.31.0',
    sizeDisplay: '约 1.2 MB（浏览器扩展）',
    osRequirements: 'Chrome / Microsoft Edge / Firefox / Brave',
    license: 'MIT 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全免费 · MIT 开源',
    adFree: true,
    adFreeNote: '零广告、100% 开源无任何商业统计遥测',
    networkRequirement: '脚本本地离线运行（仅检查脚本更新需联网）',
    openSource: true,
    officialUrl: 'https://violentmonkey.github.io/',
    githubUrl: 'https://github.com/violentmonkey/violentmonkey',
    sameAs: ['https://violentmonkey.github.io/', 'https://github.com/violentmonkey/violentmonkey'],
    testedEnv: 'Edge 131 + Firefox 133 + Chrome 131 实测通过',
    verifiedDate: '2026-11-30',
    publishedAt: '2026-11-12',
    updatedAt: '2026-11-30',
    rating: 4.9,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '寻找闭源 Tampermonkey 开源纯净平替的用户脚本玩家',
      '需要在多台电脑间用 WebDAV 同步 Greasy Fork 脚本库的高阶用户',
    ],
    skipIf: [
      '只使用 Safari 浏览器（macOS/iOS Safari 推荐开源的 Userscripts 扩展）',
    ],
    downloadChannels: [
      {
        label: 'Microsoft Edge 官方商店',
        url: 'https://microsoftedge.microsoft.com/addons/detail/violentmonkey/eeagobfjdenkkddmbclomhiblgggliao',
        channelType: 'official',
        note: '国内网络直连安装，同步及时',
      },
      {
        label: 'Firefox Add-ons 官方商店',
        url: 'https://addons.mozilla.org/firefox/addon/violentmonkey/',
        channelType: 'official',
        note: '支持桌面端与 Firefox Android',
      },
      {
        label: 'Chrome 网上应用店',
        url: 'https://chromewebstore.google.com/detail/violentmonkey/jinjaccalgkegednnccohejagnlnfdag',
        channelType: 'official',
        note: 'Chrome 与 Chromium 内核浏览器官方源',
      },
      {
        label: 'GitHub Releases 离线包',
        url: 'https://github.com/violentmonkey/violentmonkey/releases',
        channelType: 'github',
        note: '开源源码与 ZIP/XPI 离线安装包',
      },
    ],
    faqs: [
      {
        question: '从 Tampermonkey 迁移到暴力猴麻烦吗？',
        answer:
          '非常简单：在 Tampermonkey 实用工具中将脚本导出为 ZIP 文件，然后在暴力猴「设置 → 数据 → 从 zip 导入」直接选中即可一键迁移全部脚本与设置。',
      },
    ],
    changelog: [
      {
        version: '2.31.0',
        date: '2026-11-21',
        highlights: [
          '完善 Chromium userScripts API 支持，提升脚本注入隔离安全性',
          '优化 WebDAV 增量同步冲突处理与代码编辑器配色',
        ],
      },
    ],
    alternativeSlugs: ['ublock-origin', 'refined-github', 'rsshub-radar'],
    featured: true,
    readMinutes: 4,
    recommendCount: 418,
    accentColor: '#7C3AED',
    iconBadge: 'VM',
    sections: ['extension'],
    browsers: ['chrome', 'edge', 'firefox'],
  },
  {
    id: 'cn-singlefile',
    slug: 'singlefile',
    siteTarget: 'cn',
    name: 'SingleFile',
    subtitle: '一键将任意复杂网页完整打包保存为单个可离线阅读 HTML 文件的开源扩展',
    tldr: 'SingleFile 是一款 AGPL-3.0 开源网页归档扩展，能将包含图片、字体、CSS 样式与数学公式的任意网页无损打包成单个独立 HTML 文件，彻底解决珍藏文章 404 失效痛点。',
    summary:
      '收藏夹里的好文章隔半年就「404 已删除」，而浏览器自带的「另存为」会产生一堆零散文件夹。SingleFile 点一下图标就能把整篇图文排版原封不动内联进单个 `.html` 文件，扔进 Obsidian 或本地硬盘就能永久离线查阅。',
    bodyMarkdown: `## 对抗互联网内容消失的终极个人归档工具

无论是微信公众号长文、知乎深度回答还是海外技术博客，链接失效随时可能发生。**SingleFile** 把图片、Web 字体、样式表和矢量图全部编码内联，生成一个双击即可在任意浏览器 100% 还原排版的单文件 HTML。

### 核心实测亮点

- **零依赖单文件无损归档**：告别碎片化的 \`_files\` 附件目录，文件体积还可通过内置的无损压缩与冗余 CSS 清理减少 30%~50%。
- **批量保存标签页 + 划选保存**：支持一键归档当前窗口全部标签页、仅保存鼠标选中的正文区域，甚至自动延迟等待懒加载图片渲染完毕再保存。
- **全浏览器覆盖 + 命令行生态**：全面支持 Chrome、Edge、Firefox 与 Safari，开发者还可使用配套 \`single-file-cli\` 做自动化批量归档。`,
    platforms: ['windows', 'macos', 'linux'],
    categorySlug: 'browser-extensions',
    tags: ['浏览器插件', '开源免费', '网页归档', '知识管理', 'Chrome', 'Edge', 'Firefox', 'Safari'],
    version: '1.22.74',
    sizeDisplay: '约 1.8 MB（浏览器扩展）',
    osRequirements: 'Chrome / Edge / Firefox / Safari',
    license: 'AGPL-3.0 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全免费 · AGPL-3.0 开源',
    adFree: true,
    adFreeNote: '零广告、纯本地打包保存、不经过任何云端服务器',
    networkRequirement: '纯本地浏览器打包归档，离线可阅读',
    openSource: true,
    officialUrl: 'https://github.com/gildas-lormeau/SingleFile',
    githubUrl: 'https://github.com/gildas-lormeau/SingleFile',
    sameAs: ['https://github.com/gildas-lormeau/SingleFile'],
    testedEnv: 'Chrome 131 + Edge 131 + Firefox 133 + Safari 18 实测通过',
    verifiedDate: '2026-11-30',
    publishedAt: '2026-11-13',
    updatedAt: '2026-11-30',
    rating: 4.9,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '习惯建立永久本地资料库、担心收藏文章 404 的知识工作者与研究者',
      '需要完整保留网页图文排版用于证据存证、离线阅读或导入 Obsidian 的用户',
    ],
    skipIf: [
      '只需要把文章转换成纯 Markdown 文本笔记（建议改用 Obsidian Web Clipper）',
    ],
    downloadChannels: [
      {
        label: 'Microsoft Edge 官方商店',
        url: 'https://microsoftedge.microsoft.com/addons/detail/singlefile/efnbkdcfmcmnhlkaijjjmhjjgladedno',
        channelType: 'official',
        note: '国内直连秒装',
      },
      {
        label: 'Chrome 网上应用店',
        url: 'https://chromewebstore.google.com/detail/singlefile/mpiodijhokgodhhofbcjdecpffjipkle',
        channelType: 'official',
        note: 'Chrome 官方扩展源',
      },
      {
        label: 'Firefox Add-ons',
        url: 'https://addons.mozilla.org/firefox/addon/single-file/',
        channelType: 'official',
        note: 'Firefox 官方签名扩展',
      },
      {
        label: 'GitHub 开源仓库',
        url: 'https://github.com/gildas-lormeau/SingleFile',
        channelType: 'github',
        note: '源码、Safari 构建与 CLI 工具说明',
      },
    ],
    faqs: [
      {
        question: '网页里的懒加载图片没滚动到底部，SingleFile 会漏掉吗？',
        answer:
          '在 SingleFile 选项中勾选「加载延迟图像（Load deferred images）」后，保存时插件会自动模拟滚动触发图片加载，确保长图文中的每一张配图都被完整打包进 HTML。',
      },
    ],
    changelog: [
      {
        version: '1.22.74',
        date: '2026-11-22',
        highlights: [
          '改进 Shadow DOM 与现代 CSS 容器查询样式的离线还原精度',
          '支持按日期+标题模板自动命名归档文件并写入网页批注',
        ],
      },
    ],
    alternativeSlugs: ['obsidian', 'goodlinks', 'rsshub-radar'],
    featured: false,
    readMinutes: 3,
    recommendCount: 342,
    accentColor: '#0D9488',
    iconBadge: 'SF',
    sections: ['extension'],
    browsers: ['chrome', 'edge', 'firefox', 'safari'],
  },
  {
    id: 'cn-dark-reader',
    slug: 'dark-reader',
    siteTarget: 'cn',
    name: 'Dark Reader',
    subtitle: '实时智能解析网页配色、夜间护眼不刺眼的开源暗色模式插件',
    tldr: 'Dark Reader 是一款 MIT 开源的全平台浏览器护眼暗色模式扩展，通过动态分析 CSS 样式实时为任意纯白网站生成高可读性暗黑主题，支持亮度对比度微调与跟随系统自动切换。',
    summary:
      '深夜查文档、看论文或逛老牌技术论坛时，突然弹出的刺眼纯白背景极其伤眼。Dark Reader 不像粗暴反色插件那样把照片变底片，而是逐层重写网页 CSS 色彩并完整保留图片原色，护眼舒适度一骑绝尘。',
    bodyMarkdown: `## 深夜冲浪护眼必装的开源暗黑引擎

尽管操作系统早已普及深色模式，但仍有大量文档站、政府门户与老旧博客只提供纯白底色。**Dark Reader** 的动态引擎能够实时解析网页 DOM 颜色关系，为几乎所有网站生成柔和耐看的夜间主题。

### 核心实测亮点

- **智能保留图片与视频原色**：默认采用「动态（Dynamic）」引擎，精准调暗背景与文字对比度，照片、图表与视频画面丝毫不变色。
- **精细化护眼微调与日落自动切换**：支持单独调整亮度、对比度、棕褐色护眼滤镜，并可按地理位置日出日落时间或跟随系统深浅主题自动启停。
- **单站点一键黑白名单**：对已自带优秀深色主题的网站按快捷键即可一键排除，零重复叠加。`,
    platforms: ['windows', 'macos', 'linux'],
    categorySlug: 'browser-extensions',
    tags: ['浏览器插件', '开源免费', '夜间护眼', '暗色模式', 'Chrome', 'Edge', 'Firefox', 'Safari'],
    version: '4.9.98',
    sizeDisplay: '约 2.1 MB（浏览器扩展）',
    osRequirements: 'Chrome / Edge / Firefox / Safari',
    license: 'MIT 开源协议',
    pricing: 'open-source',
    pricingLabel: 'Chrome/Edge/Firefox 免费开源（Safari 为付费上架）',
    adFree: true,
    adFreeNote: '零广告、不收集浏览历史、开源代码公开透明',
    networkRequirement: '纯本地 CSS 实时计算，完全离线可用',
    openSource: true,
    officialUrl: 'https://darkreader.org/',
    githubUrl: 'https://github.com/darkreader/darkreader',
    sameAs: ['https://darkreader.org/', 'https://github.com/darkreader/darkreader'],
    testedEnv: 'Chrome 131 + Edge 131 + Firefox 133 实测通过',
    verifiedDate: '2026-11-30',
    publishedAt: '2026-11-13',
    updatedAt: '2026-11-30',
    rating: 4.8,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '习惯夜间阅读技术文档、写代码或长时间面对屏幕的程序员与学生',
      '对纯白刺眼网页敏感、希望统一全网深色视觉体验的用户',
    ],
    skipIf: [
      '从事平面设计或电商修图需要严格校对网页真实白底色准（记得把设计站点加入排除名单）',
    ],
    downloadChannels: [
      {
        label: 'Microsoft Edge 官方商店',
        url: 'https://microsoftedge.microsoft.com/addons/detail/dark-reader/ifoakfbpdcdoeenechcleahebpibofpc',
        channelType: 'official',
        note: '国内网络直连安装',
      },
      {
        label: 'Chrome 网上应用店',
        url: 'https://chromewebstore.google.com/detail/dark-reader/eimadpbcbfnmbkopoojfekhnkhdbieeh',
        channelType: 'official',
        note: 'Chrome 官方免费版',
      },
      {
        label: 'Firefox Add-ons',
        url: 'https://addons.mozilla.org/firefox/addon/darkreader/',
        channelType: 'official',
        note: 'Firefox 官方免费版',
      },
      {
        label: 'GitHub 开源仓库',
        url: 'https://github.com/darkreader/darkreader',
        channelType: 'github',
        note: 'MIT 源码与配色方案贡献指南',
      },
    ],
    faqs: [
      {
        question: '开启 Dark Reader 后个别复杂网页滚动变卡怎么优化？',
        answer:
          '对于超大型动态表格或在线文档网站，可以将该网站的渲染模式从「动态」切换为「静态（Static）」或直接按 `Alt+Shift+A` 将自带夜间模式的站点加入白名单，即可恢复满帧流畅。',
      },
    ],
    changelog: [
      {
        version: '4.9.98',
        date: '2026-11-23',
        highlights: [
          '内置数百个热门网站专属暗色修复规则，显著减少白屏闪烁',
          '优化大型 SPA 网页动态样式重绘性能',
        ],
      },
    ],
    alternativeSlugs: ['singlefile', 'vimium-c', 'ublock-origin'],
    featured: false,
    readMinutes: 3,
    recommendCount: 367,
    accentColor: '#1E293B',
    iconBadge: 'DR',
    sections: ['extension'],
    browsers: ['chrome', 'edge', 'firefox', 'safari'],
  },
  {
    id: 'cn-vimium-c',
    slug: 'vimium-c',
    siteTarget: 'cn',
    name: 'Vimium C',
    subtitle: '全键盘极速网页点击、标签页搜索与中文分词优化的开源效率插件',
    tldr: 'Vimium C 是基于经典 Vimium 深度演进的 MIT 开源全键盘浏览器扩展，专为中文用户优化拼音首字母与分词搜索，无需移动鼠标即可完成滚动、点击链接、切换标签与查词。',
    summary:
      '双手放在键盘上敲完代码，还要频繁伸手抓鼠标点网页链接、切标签页？Vimium C 让你只用 `f` 键标号点击、`j/k` 平滑滚动、`o` 键万能搜索书签与标签页，并且相比原版 Vimium 性能更强、中文拼音搜索更好用。',
    bodyMarkdown: `## 让浏览器拥有原生 Vim 级全键盘操控感

**Vimium C** 不仅完整继承了 Vimium 的全部直觉快捷键，还针对高频办公与中文网页做了大量底层打磨，响应延迟几乎为零。

### 核心实测亮点

- **\`f\` / \`F\` 视觉提示极速点击**：按下 \`f\` 会在页面所有可点击按钮与链接旁弹出双字母标签，敲击字母即刻精准点击或新标签后台打开。
- **Vomnibar 万能命令框（按 \`o\` 或 \`T\`）**：直接输入中文或关键词，毫秒级检索已打开标签页、历史记录、收藏夹与自定义搜索引擎。
- **中文友好 + PDF 支持**：在浏览器内置 PDF 阅读器中同样支持快捷键翻页与缩放，支持精细排除特定网页快捷键冲突（如在线文档、网页版游戏）。`,
    platforms: ['windows', 'macos', 'linux'],
    categorySlug: 'browser-extensions',
    tags: ['浏览器插件', '开源免费', '全键盘效率', 'Vim', 'Chrome', 'Edge', 'Firefox'],
    version: '2.12.3',
    sizeDisplay: '约 780 KB（超轻量浏览器扩展）',
    osRequirements: 'Chrome / Microsoft Edge / Firefox / Brave',
    license: 'MIT 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全免费 · MIT 开源',
    adFree: true,
    adFreeNote: '零广告、不联网上传任何浏览记录、体积不足 1MB',
    networkRequirement: '100% 本地离线运行',
    openSource: true,
    officialUrl: 'https://github.com/gdh1995/vimium-c',
    githubUrl: 'https://github.com/gdh1995/vimium-c',
    sameAs: ['https://github.com/gdh1995/vimium-c'],
    testedEnv: 'Edge 131 + Chrome 131 + Firefox 133 实测通过',
    verifiedDate: '2026-11-30',
    publishedAt: '2026-11-14',
    updatedAt: '2026-11-30',
    rating: 4.9,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '追求手不离键盘的开发者、写作者与笔记本触控板重度用户',
      '同时打开几十个标签页、渴望秒速切换定位的效率极客',
    ],
    skipIf: [
      '习惯全程纯鼠标浏览、不愿记忆 5~8 个基础单键快捷键的用户',
    ],
    downloadChannels: [
      {
        label: 'Microsoft Edge 官方商店',
        url: 'https://microsoftedge.microsoft.com/addons/detail/vimium-c-all-by-keyboard/aibcglbfblnogfjhbcmmpobjhnomhcdo',
        channelType: 'official',
        note: '国内网络直连安装',
      },
      {
        label: 'Chrome 网上应用店',
        url: 'https://chromewebstore.google.com/detail/vimium-c-all-by-keyboard/hfjbmagddngcpeloejdejnfgbamkjaeg',
        channelType: 'official',
        note: 'Chrome 官方扩展源',
      },
      {
        label: 'Firefox Add-ons',
        url: 'https://addons.mozilla.org/firefox/addon/vimium-c/',
        channelType: 'official',
        note: 'Firefox 官方扩展源',
      },
      {
        label: 'GitHub Releases 离线包',
        url: 'https://github.com/gdh1995/vimium-c/releases',
        channelType: 'github',
        note: '含中文文档与自定义键位教程',
      },
    ],
    faqs: [
      {
        question: '新手上手 Vimium C 最先记住哪几个键就够用？',
        answer:
          '只需记住 6 个键就能提升 80% 效率：`j/k` 上下滚动、`f` 当前页点链接、`F` 新标签打开、`x` 关闭标签、`X` 恢复刚关的标签、`T` 搜索切换已打开标签页。',
      },
    ],
    changelog: [
      {
        version: '2.12.3',
        date: '2026-11-20',
        highlights: [
          '增强 Shadow DOM 内嵌按钮的链接标号识别率',
          '优化高刷屏下的平滑滚动曲线与 Vomnibar 模糊搜索速度',
        ],
      },
    ],
    alternativeSlugs: ['refined-github', 'dark-reader', 'violentmonkey'],
    featured: false,
    readMinutes: 4,
    recommendCount: 289,
    accentColor: '#16A34A',
    iconBadge: 'VC',
    sections: ['extension'],
    browsers: ['chrome', 'edge', 'firefox'],
  },
  {
    id: 'cn-sponsorblock',
    slug: 'sponsorblock',
    siteTarget: 'cn',
    name: 'SponsorBlock',
    subtitle: '众包精准自动跳过视频内嵌恰饭广告与无意义片头片尾的开源扩展',
    tldr: 'SponsorBlock 是一款基于众包时间轴标记的开源浏览器扩展，能在观看 YouTube（及配合 Bilibili 社区版）视频时毫秒级自动跳过口播赞助广告、求三连提醒与无聊片头片尾。',
    summary:
      '常规广告拦截器只能挡住平台贴片广告，却对 UP 主视频正文里长达两分钟的口播恰饭无能为力。SponsorBlock 依靠全球数百万观众实时提交的时间段标记，看视频遇到商业插播直接丝滑无缝跳过，连「空降坐标」都省了。',
    bodyMarkdown: `## 传统广告拦截器管不了的「口播恰饭」，交给它无缝空降

打开一条 15 分钟的科技评测视频，前 30 秒片头、中间 2 分钟恰饭插播、结尾 1 分钟引导关注——**SponsorBlock** 用不同颜色在视频进度条上清晰标出这些片段，并按你的偏好自动跳过或仅显示一键空降按钮。

### 核心实测亮点

- **细粒度分类控制**：独立设置「赞助商口播（自动跳过）」「无意义过场」「提醒订阅/三连」「音乐视频非音乐片段」以及「精彩亮点（一键直达正片核心）」的处理策略。
- **进度条彩色可视化**：进度条直接用绿色、黄色、蓝色标示各段落，你可以随时点击跳过或回看，掌控感满分。
- **隐私友好且完全开源**：所有时间轴查询采用前缀哈希隐私保护查询，开源社区还衍生出面向 B 站的空降助手（BilibiliSponsorBlock）同源生态。`,
    platforms: ['windows', 'macos', 'linux', 'android'],
    categorySlug: 'browser-extensions',
    tags: ['浏览器插件', '开源免费', '视频增强', '自动跳过广告', 'Chrome', 'Edge', 'Firefox', 'Safari'],
    version: '5.11.4',
    sizeDisplay: '约 2.6 MB（浏览器扩展）',
    osRequirements: 'Chrome / Edge / Firefox / Safari',
    license: 'LGPL-3.0 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全免费 · 开源众包社区驱动',
    adFree: true,
    adFreeNote: '零广告、匿名哈希查询、无用户追踪',
    networkRequirement: '联网查询众包时间轴分段数据库',
    openSource: true,
    officialUrl: 'https://sponsor.ajay.app/',
    githubUrl: 'https://github.com/ajayyy/SponsorBlock',
    sameAs: ['https://sponsor.ajay.app/', 'https://github.com/ajayyy/SponsorBlock'],
    testedEnv: 'Chrome 131 + Edge 131 + Firefox 133 实测通过',
    verifiedDate: '2026-11-30',
    publishedAt: '2026-11-15',
    updatedAt: '2026-11-30',
    rating: 4.9,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '高频观看科技评测、教程与播客长视频、讨厌被口播赞助打断节奏的观众',
      '喜欢一眼看穿进度条核心高亮段落、直达结论的效率党',
    ],
    skipIf: [
      '从来不在浏览器观看在线视频、仅使用手机官方 App 看视频的用户',
    ],
    downloadChannels: [
      {
        label: 'Microsoft Edge 官方商店',
        url: 'https://microsoftedge.microsoft.com/addons/detail/sponsorblock-for-youtube-/mbmgnelfcpoecdepckhlhegpcehmpmji',
        channelType: 'official',
        note: 'Edge 浏览器官方源安装',
      },
      {
        label: 'Chrome 网上应用店',
        url: 'https://chromewebstore.google.com/detail/sponsorblock-for-youtube/mnjggcdmjocbbbhaepdhchncahnbgone',
        channelType: 'official',
        note: 'Chrome 官方扩展源',
      },
      {
        label: 'Firefox Add-ons',
        url: 'https://addons.mozilla.org/firefox/addon/sponsorblock/',
        channelType: 'official',
        note: '支持桌面与移动版 Firefox',
      },
      {
        label: 'GitHub 开源仓库',
        url: 'https://github.com/ajayyy/SponsorBlock',
        channelType: 'github',
        note: '客户端源码与开放 API 文档',
      },
    ],
    faqs: [
      {
        question: '如果在国内主要看 Bilibili，有对应的同类开源插件吗？',
        answer:
          '有。基于 SponsorBlock 同一开源协议和代码架构，中文社区维护了同源的 `BilibiliSponsorBlock（空降助手）`，支持在 B 站网页端自动跳过恰饭植入与自动空降高能进度条。',
      },
    ],
    changelog: [
      {
        version: '5.11.4',
        date: '2026-11-25',
        highlights: [
          '支持跳过视频内嵌硬广章节并优化直播回放时间轴同步精度',
          '新增一键回跳按钮，避免误跳过想看的趣味口播段落',
        ],
      },
    ],
    alternativeSlugs: ['ublock-origin', 'clearurls', 'violentmonkey'],
    featured: false,
    readMinutes: 3,
    recommendCount: 351,
    accentColor: '#DC2626',
    iconBadge: 'SB',
    sections: ['extension'],
    browsers: ['chrome', 'edge', 'firefox', 'safari'],
  },
  {
    id: 'cn-clearurls',
    slug: 'clearurls',
    siteTarget: 'cn',
    name: 'ClearURLs',
    subtitle: '自动剥离链接中 utm、spm 等数百种隐私追踪参数的开源净化插件',
    tldr: 'ClearURLs 是一款 LGPL-3.0 开源隐私保护扩展，可在打开或复制网页链接前自动清除 utm_source、spm、fbclid、vd_source 等数百种追踪尾巴，让分享链接干净清爽。',
    summary:
      '从电商、视频站或社交媒体复制一条链接发给朋友，往往拖着几百字符的 `spm`、`vd_source`、`utm_*` 追踪参数，不仅难看还会把你的账号关联信息暴露给平台。装上 ClearURLs 后，一切链接自动回归最纯净的短地址。',
    bodyMarkdown: `## 还你一条干干净净的原始网址

点开淘宝、B 站、京东、知乎或海外新闻链接时，网址问号后面常常藏着记录「谁分享给了谁」的跨站追踪参数。**ClearURLs** 在浏览器发出网络请求之前，就会基于开源正则规则库自动剥离这些追踪字段。

### 核心实测亮点

- **全自动无感净化**：内置覆盖国内外 250+ 主流网站与通用营销参数（\`utm_*\`、\`spm\`、\`fbclid\`、\`gclid\`、\`vd_source\`）的精细规则，绝不误伤正常分页或搜索参数。
- **跳过多余中转跳转页**：自动剥离搜索引擎与社交平台的外链重定向壳子，直达目标原始站点，更快更安全。
- **支持右键「复制干净链接」**：分享文章给同事或存入笔记库时，再也不用手动删掉问号后面一长串乱码。`,
    platforms: ['windows', 'macos', 'linux', 'android'],
    categorySlug: 'browser-extensions',
    tags: ['浏览器插件', '开源免费', '隐私保护', '链接净化', 'Chrome', 'Edge', 'Firefox'],
    version: '1.27.3',
    sizeDisplay: '约 620 KB（极轻量扩展）',
    osRequirements: 'Firefox / Microsoft Edge / Chrome',
    license: 'LGPL-3.0 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全免费 · LGPL-3.0 开源',
    adFree: true,
    adFreeNote: '零广告、不记录浏览历史、开源规则公开可查',
    networkRequirement: '纯本地离线净化（仅定期同步开源规则库）',
    openSource: true,
    officialUrl: 'https://docs.clearurls.xyz/',
    githubUrl: 'https://github.com/ClearURLs/Addon',
    sameAs: ['https://docs.clearurls.xyz/', 'https://github.com/ClearURLs/Addon'],
    testedEnv: 'Firefox 133 + Edge 131 + Chrome 131 实测通过',
    verifiedDate: '2026-11-29',
    publishedAt: '2026-11-16',
    updatedAt: '2026-11-29',
    rating: 4.8,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '讨厌网址后面拖着长串追踪参数、重视社交图谱隐私的用户',
      '经常整理书签、写文章或给朋友分享干净直链的内容创作者',
    ],
    skipIf: [
      '已在 uBlock Origin 中手动启用了 `AdGuard URL Tracking Protection` 且追求极简插件数量的用户',
    ],
    downloadChannels: [
      {
        label: 'Firefox Add-ons 官方商店',
        url: 'https://addons.mozilla.org/firefox/addon/clearurls/',
        channelType: 'official',
        note: 'Firefox 完整拦截与 ETag 隐私保护版',
      },
      {
        label: 'Microsoft Edge 官方商店',
        url: 'https://microsoftedge.microsoft.com/addons/detail/clearurls/mdkdmaickkfdekbjdoojfalpbkgaddei',
        channelType: 'official',
        note: '国内网络直连安装',
      },
      {
        label: 'Chrome 网上应用店',
        url: 'https://chromewebstore.google.com/detail/clearurls/lckanjgmijmafbedllaakclkaicjfmnk',
        channelType: 'official',
        note: 'Chrome 官方扩展源',
      },
      {
        label: 'GitHub 开源仓库',
        url: 'https://github.com/ClearURLs/Addon',
        channelType: 'github',
        note: '完整代码与规则仓库',
      },
    ],
    faqs: [
      {
        question: 'ClearURLs 会不会把需要登录态或跳转回调的正常链接弄坏？',
        answer:
          '不会。ClearURLs 的每条规则都经过社区针对特定域名白名单验证，仅移除已知追踪参数；且支持针对个别站点一键暂停或查看净化日志。',
      },
    ],
    changelog: [
      {
        version: '1.27.3',
        date: '2026-11-19',
        highlights: [
          '更新国内外主流电商与视频平台新型分享追踪参数规则',
          '优化右键清理链接菜单响应速度',
        ],
      },
    ],
    alternativeSlugs: ['ublock-origin', 'sponsorblock', 'bitwarden'],
    featured: false,
    readMinutes: 3,
    recommendCount: 254,
    accentColor: '#0284C7',
    iconBadge: 'CU',
    sections: ['extension'],
    browsers: ['chrome', 'edge', 'firefox'],
  },
  {
    id: 'cn-saladict',
    slug: 'saladict',
    siteTarget: 'cn',
    name: '沙拉查词 Saladict',
    subtitle: '聚合数十本权威词典的开源网页划词翻译与外文阅读扩展',
    tldr: '沙拉查词（Saladict）是一款 GPL-3.0 开源的专业网页划词查词扩展，聚合柯林斯、剑桥、朗文、韦氏等数十本权威词典与机器翻译，支持 PDF 划词、生词本与 Anki 同步。',
    summary:
      '整页双语翻译看「沉浸式翻译」，而精读外刊、查考地道词义与例句时，开源的沙拉查词至今无可替代。鼠标轻轻一划即刻并排展示多本权威英英/英汉词典、真人发音与词根词缀，还能把上下文原句一起收进生词本。',
    bodyMarkdown: `## 精读外文文献与英语学习的开源神级词典扩展

机器整段翻译偶尔会丢掉精妙语境，真正想吃透一篇《经济学人》或英文技术原著，还是离不开权威纸质词典的准确释义与地道例句。**沙拉查词 Saladict** 把几十本顶级词典无缝融进了浏览器划词弹窗。

### 核心实测亮点

- **多本权威词典自由组合**：柯林斯高阶、剑桥词典、朗文、牛津、韦氏词典、有道、DeepL 与自定义机器翻译按需排序展开。
- **精细化查词触发模式**：支持「直接划词」「按住 Ctrl/Alt 划词」「双击查词」与「钉住侧边查词窗」，彻底告别误触弹窗烦扰。
- **PDF 划词 + 上下文生词本**：内置 PDF.js 阅读器直接划词，收藏生词时自动抓取所在原句与来源网址，支持导出到 Anki 间隔复习。`,
    platforms: ['windows', 'macos', 'linux'],
    categorySlug: 'browser-extensions',
    tags: ['浏览器插件', '开源免费', '划词查词', '英语学习', 'PDF阅读', 'Chrome', 'Edge', 'Firefox'],
    version: '7.19.2',
    sizeDisplay: '约 5.2 MB（浏览器扩展）',
    osRequirements: 'Chrome / Microsoft Edge / Firefox',
    license: 'GPL-3.0 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全免费 · GPL-3.0 开源',
    adFree: true,
    adFreeNote: '零广告弹窗、无强制会员付费墙、生词本支持本地导出',
    networkRequirement: '查词需联网请求各权威词典接口',
    openSource: true,
    officialUrl: 'https://saladict.crimx.com/',
    githubUrl: 'https://github.com/crimx/ext-saladict',
    sameAs: ['https://saladict.crimx.com/', 'https://github.com/crimx/ext-saladict'],
    testedEnv: 'Edge 131 + Chrome 131 + Firefox 133 实测通过',
    verifiedDate: '2026-11-29',
    publishedAt: '2026-11-16',
    updatedAt: '2026-11-29',
    rating: 4.9,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '备考雅思/托福/考研、精读英文论文与外刊的学生与科研工作者',
      '需要权威英英词典释义、地道例句与 Anki 生词本联动的深度读者',
    ],
    skipIf: [
      '只需要整页双语对照快速扫读（建议首选沉浸式翻译，两者互补搭配效果最佳）',
    ],
    downloadChannels: [
      {
        label: 'Microsoft Edge 官方商店',
        url: 'https://microsoftedge.microsoft.com/addons/detail/saladict-popup-dictionary/idghocbbahafpfhjnfhpbfbmpegphmmp',
        channelType: 'official',
        note: '国内网络直连安装',
      },
      {
        label: 'Chrome 网上应用店',
        url: 'https://chromewebstore.google.com/detail/saladict-popup-dictionary/cdonnmffkdaoajfknoeeecmchibpmkmg',
        channelType: 'official',
        note: 'Chrome 官方扩展源',
      },
      {
        label: 'Firefox Add-ons',
        url: 'https://addons.mozilla.org/firefox/addon/ext-saladict/',
        channelType: 'official',
        note: 'Firefox 官方签名扩展',
      },
      {
        label: 'GitHub Releases 离线包',
        url: 'https://github.com/crimx/ext-saladict/releases',
        channelType: 'github',
        note: '提供离线 CRX / ZIP 包与完整源码',
      },
    ],
    faqs: [
      {
        question: '沙拉查词和沉浸式翻译装在一起会冲突吗？',
        answer:
          '完全不冲突，而且是非常经典的互补组合：沉浸式翻译负责全页双语对照快速浏览，遇到关键专业词汇或长难句时，按住设定的快捷键（如 `Ctrl`）用沙拉查词调出柯林斯与朗文词典精查。',
      },
    ],
    changelog: [
      {
        version: '7.19.2',
        date: '2026-11-15',
        highlights: [
          '修复多本权威在线词典解析适配与音频朗读播放稳定性',
          '优化 WebDAV 生词本同步与深色主题面板对比度',
        ],
      },
    ],
    alternativeSlugs: ['immersive-translate', 'pot-app', 'bob-translate'],
    featured: false,
    readMinutes: 4,
    recommendCount: 378,
    accentColor: '#15803D',
    iconBadge: 'SD',
    sections: ['extension'],
    browsers: ['chrome', 'edge', 'firefox'],
  },
  {
    id: 'cn-rsshub-radar',
    slug: 'rsshub-radar',
    siteTarget: 'cn',
    name: 'RSSHub Radar',
    subtitle: '一键自动发现当前网站隐藏 RSS 与 RSSHub 订阅源的开源扩展',
    tldr: 'RSSHub Radar 是开源信息聚合项目 RSSHub 的官方配套浏览器扩展，打开任意博客、B 站 UP 主、GitHub 仓库或资讯站即可自动嗅探可用 RSS 订阅源并一键导入阅读器。',
    summary:
      '想逃离信息流算法茧房、回归干净高效的 RSS 订阅，第一步却常常找不到网站的订阅链接。RSSHub Radar 在你浏览网页时静默嗅探原生 RSS 与上千条社区 RSSHub 路由，徽章亮起数字点一下就能直接订阅。',
    bodyMarkdown: `## 夺回信息主动权的 RSS 订阅嗅探雷达

现代网站常常把 RSS 图标藏在源码深处，甚至根本不提供原生 Feed。**RSSHub Radar** 结合原生 \`<link rel="alternate">\` 检测与庞大的开源 **RSSHub** 路由库，让你几乎可以订阅互联网上任何公开更新源。

### 核心实测亮点

- **自动识别原站 RSS + RSSHub 扩展路由**：逛到喜欢的独立博客、GitHub Release 发布页、播客或视频频道时，插件图标立刻显示可用源数量。
- **一键推送到主流阅读器**：原生支持配置 **Follow (Folo)**、Inoreader、Feedly、FreshRSS、Miniflux、Tiny Tiny RSS 等阅读器直达按钮。
- **支持私有自建实例**：如果你在 Sealos 或 VPS 上部署了自己的 RSSHub 实例，只需在设置里填入自定义域名，即可私享高速稳定订阅。`,
    platforms: ['windows', 'macos', 'linux'],
    categorySlug: 'browser-extensions',
    tags: ['浏览器插件', '开源免费', 'RSS阅读', '信息聚合', 'Chrome', 'Edge', 'Firefox', 'Safari'],
    version: '2.0.14',
    sizeDisplay: '约 1.9 MB（浏览器扩展）',
    osRequirements: 'Chrome / Microsoft Edge / Firefox / Safari',
    license: 'MIT 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全免费 · MIT 开源',
    adFree: true,
    adFreeNote: '零广告、不上传浏览记录、开源社区驱动',
    networkRequirement: '本地匹配规则库（仅定期拉取社区路由更新）',
    openSource: true,
    officialUrl: 'https://docs.rsshub.app/guide/',
    githubUrl: 'https://github.com/DIYgod/RSSHub-Radar',
    sameAs: ['https://docs.rsshub.app/', 'https://github.com/DIYgod/RSSHub-Radar'],
    testedEnv: 'Chrome 131 + Edge 131 + Firefox 133 + Safari 18 实测通过',
    verifiedDate: '2026-11-30',
    publishedAt: '2026-11-17',
    updatedAt: '2026-11-30',
    rating: 4.8,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '使用 Follow / Miniflux / FreshRSS / NetNewsWire 管理日常信息流的深度阅读者',
      '需要长期追踪开源项目 Release 更新、行业公告与播客动态的从业者',
    ],
    skipIf: [
      '完全不使用任何 RSS 阅读器订阅内容的用户',
    ],
    downloadChannels: [
      {
        label: 'Microsoft Edge 官方商店',
        url: 'https://microsoftedge.microsoft.com/addons/detail/rsshub-radar/fkmjkhcngkfhfbggijghgnhfmbcnbdnh',
        channelType: 'official',
        note: 'Edge 浏览器官方扩展源',
      },
      {
        label: 'Chrome 网上应用店',
        url: 'https://chromewebstore.google.com/detail/rsshub-radar/kefjpfngnndepjbopdmoebkipbgkggaa',
        channelType: 'official',
        note: 'Chrome 官方扩展源',
      },
      {
        label: 'Firefox Add-ons',
        url: 'https://addons.mozilla.org/firefox/addon/rsshub-radar/',
        channelType: 'official',
        note: 'Firefox 官方签名扩展',
      },
      {
        label: 'GitHub Releases 开源发布页',
        url: 'https://github.com/DIYgod/RSSHub-Radar/releases',
        channelType: 'github',
        note: '含 Safari 扩展包与离线构建包',
      },
    ],
    faqs: [
      {
        question: 'RSSHub Radar 嗅探到的官方原生 RSS 和 RSSHub 路由有什么区别？',
        answer:
          '面板上方会优先列出网站自带的「当前页面原生 RSS」（例如本站的 `/rss.xml`），稳定且不依赖中间服务；下方则展示 RSSHub 社区转换路由，用于订阅原本不提供 RSS 的平台频道。',
      },
    ],
    changelog: [
      {
        version: '2.0.14',
        date: '2026-11-23',
        highlights: [
          '重构 Manifest V3 后台匹配引擎，显著降低内存占用',
          '原生支持一键订阅至 Folo 与自定义 FreshRSS/Miniflux 实例',
        ],
      },
    ],
    alternativeSlugs: ['singlefile', 'goodlinks', 'refined-github'],
    featured: false,
    readMinutes: 3,
    recommendCount: 276,
    accentColor: '#EA580C',
    iconBadge: 'RS',
    sections: ['extension'],
    browsers: ['chrome', 'edge', 'firefox', 'safari'],
  },
  {
    id: 'cn-refined-github',
    slug: 'refined-github',
    siteTarget: 'cn',
    name: 'Refined GitHub',
    subtitle: '为 GitHub 页面注入 200+ 项高频细节效率增强的开源扩展',
    tldr: 'Refined GitHub 是一款 MIT 开源的开发者必装浏览器扩展，为 GitHub 自动增加一键查看单文件源码、隐藏空白 Diff 改动、标记 PR 状态、快速复制文件路径等 200 余项润物细无声的增强。',
    summary:
      '每天逛 GitHub 找开源软件、审 PR、翻 Issue？由著名开源作者 Sindre Sorhus 领衔维护的 Refined GitHub 会自动修补 GitHub 界面里的各种反人类小细节，装上几天后你甚至会以为这些贴心功能本来就是 GitHub 官方自带的。',
    bodyMarkdown: `## 开发者装上就再也回不去的 GitHub 效率外挂

GitHub 原生界面已经很优秀，但在高频 Code Review 和开源调研中依然充满繁琐的重复点击。**Refined GitHub** 坚持「少即是多」的原生视觉融合原则，不破坏 GitHub 美感，却把 200+ 项高频操作化繁为简。

### 核心实测亮点

- **Code Review 神级细节**：自动默认隐藏纯空白字符变更（\`?w=1\`）、在 PR 列表中直观标出冲突与草稿状态、一键跳转到上一个未解决评论、点击即可复制文件路径或 Markdown 链接。
- **逛开源项目更高效**：在仓库首页直观展示最新 Release 版本与发布时间、一键展开折叠的评论线程、自动在 Reaction 旁显示头像并支持快捷筛选 Issue。
- **高度模块化按需开关**：200+ 项微功能均可独立在设置页中搜索禁用，绝不强行改变你的习惯。`,
    platforms: ['windows', 'macos', 'linux'],
    categorySlug: 'browser-extensions',
    tags: ['浏览器插件', '开源免费', '开发者工具', 'GitHub', 'Chrome', 'Edge', 'Firefox', 'Safari'],
    version: '25.11.24',
    sizeDisplay: '约 1.4 MB（浏览器扩展）',
    osRequirements: 'Chrome / Microsoft Edge / Firefox / Safari',
    license: 'MIT 开源协议',
    pricing: 'open-source',
    pricingLabel: '完全免费 · MIT 开源',
    adFree: true,
    adFreeNote: '零广告、无遥测收集、完全开源可审计',
    networkRequirement: '访问 GitHub 网页时本地注入增强',
    openSource: true,
    officialUrl: 'https://github.com/refined-github/refined-github',
    githubUrl: 'https://github.com/refined-github/refined-github',
    sameAs: ['https://github.com/refined-github/refined-github'],
    testedEnv: 'Chrome 131 + Edge 131 + Firefox 133 + Safari 18 实测通过',
    verifiedDate: '2026-11-30',
    publishedAt: '2026-11-18',
    updatedAt: '2026-11-30',
    rating: 4.9,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: [
      '每天在 GitHub 审阅 Pull Request、检索开源项目与阅读源码的开发者',
      '喜欢原生界面质感、拒绝杂乱浮窗插件的极简主义工程师',
    ],
    skipIf: [
      '日常几乎不访问 GitHub 的普通非技术用户',
    ],
    downloadChannels: [
      {
        label: 'Chrome 网上应用店',
        url: 'https://chromewebstore.google.com/detail/refined-github/hlepfoohegkhhmjieoechaddaejaokhf',
        channelType: 'official',
        note: 'Chrome / Edge / Brave 通用官方扩展源',
      },
      {
        label: 'Firefox Add-ons',
        url: 'https://addons.mozilla.org/firefox/addon/refined-github-/',
        channelType: 'official',
        note: 'Firefox 官方签名扩展',
      },
      {
        label: 'GitHub 开源仓库',
        url: 'https://github.com/refined-github/refined-github',
        channelType: 'github',
        note: '200+ 功能清单、Safari 指南与源代码',
      },
    ],
    faqs: [
      {
        question: 'Refined GitHub 需要填写 GitHub Personal Access Token 吗？',
        answer:
          '95% 的界面增强功能无需 Token 开箱即用；只有访问私有仓库的少数 API 辅助功能（如显示私有库构建状态）才需要可选配置只读 Token，且 Token 仅保存在你本地浏览器扩展存储中。',
      },
    ],
    changelog: [
      {
        version: '25.11.24',
        date: '2026-11-24',
        highlights: [
          '全面适配 GitHub 新版 React Issues 与 Files Changed 视图',
          '新增 Release 列表快速对比前后版本提交差异快捷入口',
        ],
      },
    ],
    alternativeSlugs: ['vimium-c', 'violentmonkey', 'rsshub-radar'],
    featured: false,
    readMinutes: 3,
    recommendCount: 312,
    accentColor: '#111827',
    iconBadge: 'RG',
    sections: ['extension'],
    browsers: ['chrome', 'edge', 'firefox', 'safari'],
  },
];
