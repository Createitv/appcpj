import type { TutorialSeries } from './schemas.js';

export const CN_TUTORIAL_SERIES: TutorialSeries[] = [
  {
    id: 'series-cn-obsidian',
    slug: 'obsidian-second-brain',
    siteTarget: 'cn',
    title: 'Obsidian 零基础搭建个人第二大脑',
    subtitle: '从本地 Markdown 仓库、双向链接到免费多端同步与 AI 提炼的完整 6 集实战课',
    summary:
      '告别笔记软件倒闭与会员涨价焦虑！本套 6 集连载课程带你用开源理念驱动的本地知识库工具 Obsidian，从零完成仓库规划、MOC 目录架构、5 款必装高口碑插件、日记模板流、跨端零成本同步以及本地知识库 AI 提炼实战。',
    coverTheme: 'obsidian-nebula',
    accentColor: '#7C3AED',
    difficulty: 'beginner',
    status: 'completed',
    relatedAppSlugs: ['obsidian', 'pure-writer'],
    instructor: '林澈 · 软件测评君编辑部',
    updatedAt: '2026-12-01',
    episodes: [
      {
        episodeNumber: 1,
        slug: 'ep-01-vault-setup',
        title: '第 01 集：安装、中文界面与本地 Vault 仓库最佳实践',
        duration: '09:40',
        durationSeconds: 580,
        summary:
          '详解为什么本地 Markdown 文件夹才是对抗数据绑架的终极方案，演示 Obsidian 首次创建仓库、附件路径规范与清爽主题配置。',
        videoProvider: 'bilibili',
        videoId: 'BV1ObsidianEp01',
        embedUrl: 'https://player.bilibili.com/player.html?bvid=BV1ObsidianEp01&high_quality=1',
        watchUrl: 'https://www.bilibili.com/video/BV1ObsidianEp01',
        keyTakeaways: [
          '所有笔记均以标准 .md 纯文本存放在本地文件夹，脱离任何云厂商',
          '设置附件默认存放至 ./assets 子目录，避免根目录被图片塞满',
          '开启「实时预览」与行号显示，获得接近 Typora 的丝滑写作体验',
        ],
        notesMarkdown: `## 本集核心操作清单

1. **创建独立 Vault 仓库**：建议在非系统盘（如 \`D:\\SecondBrain\` 或 \`~/Documents/SecondBrain\`）新建空目录，不要直接放进 OneDrive 与 iCloud 双重嵌套目录，防止产生冲突副本。
2. **附件目录标准化**：进入 \`设置 → 文件与链接 → 附件默认存放路径\`，选择 **当前文件所在文件夹下的子文件夹** 并填入 \`assets\`。
3. **关闭自动更新弹窗干扰**：Obsidian 默认按小版本静默更新，若追求绝对稳定可在 \`关于\` 中检查核心版本。

### 必背入门快捷键

| 功能 | Windows / Linux | macOS |
| --- | --- | --- |
| 打开命令面板 | \`Ctrl + P\` | \`Cmd + P\` |
| 快速切换笔记 | \`Ctrl + O\` | \`Cmd + O\` |
| 切换阅读/编辑视图 | \`Ctrl + E\` | \`Cmd + E\` |
| 打开设置面板 | \`Ctrl + ,\` | \`Cmd + ,\` |`,
        timestamps: [
          { time: '00:00', seconds: 0, label: '为什么选择本地 Markdown 知识库' },
          { time: '02:15', seconds: 135, label: '创建 Vault 与推荐目录结构' },
          { time: '05:30', seconds: 330, label: '附件路径、链接格式与字体调优' },
          { time: '08:10', seconds: 490, label: '本集实操复盘与作业' },
        ],
        freePreview: true,
      },
      {
        episodeNumber: 2,
        slug: 'ep-02-links-and-moc',
        title: '第 02 集：双向链接、标签体系与 PARA + MOC 混合目录架构',
        duration: '11:25',
        durationSeconds: 685,
        summary:
          '解决「文件夹分太细找不到、全靠双链又太乱」的核心痛点，手把手搭建 4 层 PARA 顶层目录与 MOC 索引卡片。',
        videoProvider: 'bilibili',
        videoId: 'BV1ObsidianEp02',
        embedUrl: 'https://player.bilibili.com/player.html?bvid=BV1ObsidianEp02&high_quality=1',
        watchUrl: 'https://www.bilibili.com/video/BV1ObsidianEp02',
        keyTakeaways: [
          '用 00-Inbox、10-Projects、20-Areas、30-Resources、40-Archives 稳定主干结构',
          '使用 [[双链]] 与 ![[块嵌入]] 将零散笔记串联成主题地图 (MOC)',
          '标签只用来标记「状态与类型」（如 #待整理、#书摘），不要拿标签当文件夹用',
        ],
        notesMarkdown: `## PARA + MOC 混合架构

很多新手上手 Obsidian 后沉迷关系图谱，结果两周后找不到工作文档。最稳妥的工程化做法是 **浅层目录 + 主题 MOC（Map of Content）**：

- \`00-Inbox\`：所有临时灵感与网页剪藏先丢进来，每周日清空一次
- \`10-Projects\`：有明确截止日期的进行中项目
- \`20-Areas\`：长期维护的责任领域（健康、财务、技术栈）
- \`30-Resources\`：参考资料、软件评测、模板素材
- \`40-Archives\`：已完结项目归档

### 双链进阶语法

- 引用标题块：\`[[Obsidian 快捷指南#常用插件]]\`
- 直接渲染嵌入块：\`![[Obsidian 快捷指南#常用插件]]\`
- 为链接起可读别名：\`[[2026-Q4-OKR|第四季度目标]]\``,
        timestamps: [
          { time: '00:00', seconds: 0, label: '文件夹派 vs 双链派的终极和解' },
          { time: '03:10', seconds: 190, label: '搭建 5 大顶层 PARA 目录' },
          { time: '06:45', seconds: 405, label: '编写你的第一张 MOC 主题导航卡' },
          { time: '09:30', seconds: 570, label: '反向链接面板与出链高效复盘' },
        ],
        freePreview: true,
      },
      {
        episodeNumber: 3,
        slug: 'ep-03-essential-plugins',
        title: '第 03 集：克制选品！必装 5 大高口碑效率插件实战',
        duration: '12:50',
        durationSeconds: 770,
        summary:
          '拒绝装 40 个插件把启动拖慢到 5 秒！精选 Dataview、Templater、Calendar、Tasks 与 Editing Toolbar 五款核心插件。',
        videoProvider: 'bilibili',
        videoId: 'BV1ObsidianEp03',
        embedUrl: 'https://player.bilibili.com/player.html?bvid=BV1ObsidianEp03&high_quality=1',
        watchUrl: 'https://www.bilibili.com/video/BV1ObsidianEp03',
        keyTakeaways: [
          'Dataview：把 Markdown Frontmatter 变成类似 Notion 的动态查询数据库',
          'Templater：支持动态日期、光标定位与脚本化新建笔记模板',
          'Tasks + Calendar：无需离开 Obsidian 即可聚合全库待办与日记回溯',
        ],
        notesMarkdown: `## 5 大克制必装插件清单

| 插件名称 | 核心用途 | 性能开销 |
| --- | --- | --- |
| **Dataview** | 动态表格/列表检索 Frontmatter 属性 | 低 |
| **Templater** | 自动化模板变量与创建日期填充 | 极低 |
| **Calendar** | 右侧边栏可视化日历一键跳转日记 | 极低 |
| **Tasks** | 全库聚合 \`- [ ]\` 待办并支持截止日期筛选 | 低 |
| **Style Settings** | 精细微调 Minimal 主题配色与排版间距 | 极低 |

> **排坑提示**：安装社区插件前请在 \`设置 → 第三方插件\` 中关闭安全模式；国内网络若社区市场加载缓慢，可使用开源加速插件或直接将 GitHub Release 的 \`main.js / manifest.json / styles.css\` 放入 \`.obsidian/plugins/\`。`,
        timestamps: [
          { time: '00:00', seconds: 0, label: '为什么不要盲目照搬别人的插件库' },
          { time: '02:30', seconds: 150, label: 'Dataview 3 分钟写出自动汇总仪表盘' },
          { time: '06:20', seconds: 380, label: 'Templater 与 Calendar 联动演示' },
          { time: '10:05', seconds: 605, label: 'Tasks 全库待办汇总与快捷键绑定' },
        ],
        freePreview: true,
      },
      {
        episodeNumber: 4,
        slug: 'ep-04-daily-notes-workflow',
        title: '第 04 集：零阻力日记流、读书笔记模板与 YAML 属性规范',
        duration: '10:15',
        durationSeconds: 615,
        summary:
          '演示如何用一套统一的 YAML Properties 属性 + 日记/周报/读书卡片模板，让每天 5 分钟的复盘真正坚持下来。',
        videoProvider: 'bilibili',
        videoId: 'BV1ObsidianEp04',
        embedUrl: 'https://player.bilibili.com/player.html?bvid=BV1ObsidianEp04&high_quality=1',
        watchUrl: 'https://www.bilibili.com/video/BV1ObsidianEp04',
        keyTakeaways: [
          '使用 Obsidian 原生 Properties 可视化编辑 YAML Frontmatter，不再怕手写缩进报错',
          '每日三件事 + 碎片记录流，把日记变成全库的时间索引入口',
          '通过 Dataview 自动汇总本周所有日记中的 #灵感 与未完成任务',
        ],
        notesMarkdown: `## 标准日记模板示例

\`\`\`markdown
---
date: <% tp.date.now("YYYY-MM-DD") %>
tags: [daily]
mood: 平静
---

## 今日核心推进（最多 3 件）
- [ ] 

## 碎片速记与链接
- 

## 今日复盘
- 收获：
- 明天优化：
\`\`\`

### 为什么建议统一 Properties？
当所有读书笔记、项目卡片都包含 \`status\`、\`rating\`、\`updated\` 字段后，你可以用 4 行 Dataview 语法在主页自动生成「正在读的书」和「本周待跟进项目」面板。`,
        timestamps: [
          { time: '00:00', seconds: 0, label: '日记流为什么比建一堆空目录更易坚持' },
          { time: '02:45', seconds: 165, label: '配置 Properties 属性与自动日期模板' },
          { time: '06:30', seconds: 390, label: '读书卡片与项目复盘模板实战' },
          { time: '08:50', seconds: 530, label: '打造自动更新的 Weekly Dashboard' },
        ],
        freePreview: true,
      },
      {
        episodeNumber: 5,
        slug: 'ep-05-free-multi-device-sync',
        title: '第 05 集：电脑与手机全平台零成本同步方案横向实测',
        duration: '13:10',
        durationSeconds: 790,
        summary:
          '全面对比 Remotely Save（WebDAV/S3）、Syncthing 局域网/点对点同步、Git 同步与 iCloud 在 Win/Mac/iOS/Android 的稳定性。',
        videoProvider: 'bilibili',
        videoId: 'BV1ObsidianEp05',
        embedUrl: 'https://player.bilibili.com/player.html?bvid=BV1ObsidianEp05&high_quality=1',
        watchUrl: 'https://www.bilibili.com/video/BV1ObsidianEp05',
        keyTakeaways: [
          '纯苹果全家桶优先原生 iCloud Drive，配置最省心且支持 iOS 快捷指令写入',
          'Windows + Android + Mac 跨生态首选 Remotely Save 搭配 S3/WebDAV，全端加密',
          '同步插件配置时建议避开高频变动缓存文件，并开启定期 Git 历史快照兜底',
        ],
        notesMarkdown: `## 四大免费同步方案横评

| 方案 | 适用平台 | 延迟表现 | 推荐人群 |
| --- | --- | --- | --- |
| **Remotely Save + WebDAV/R2** | 全平台 (Win/Mac/iOS/Android) | 秒级 | 跨生态主力首选 |
| **Syncthing** | Win/Mac/Linux/Android | 毫秒级局域网 | 极客/隐私优先用户 |
| **iCloud Drive** | macOS + iOS + iPadOS | 秒级 | 纯苹果生态用户 |
| **Obsidian Git** | 桌面端为主 | 按定时提交 | 程序员/需完整版本回滚 |

### 防冲突黄金法则
1. 尽量只启用 **一种** 同步引擎，切勿同时用网盘客户端和 Remotely Save 同步同一目录。
2. 移动端开启 \`进入应用时自动同步\` 与 \`退出前延迟同步\`，可大幅降低双端同时编辑冲突概率。`,
        timestamps: [
          { time: '00:00', seconds: 0, label: '四大免费跨端同步路线对比' },
          { time: '03:20', seconds: 200, label: 'Remotely Save 绑定对象存储/WebDAV 全流程' },
          { time: '08:00', seconds: 480, label: 'iOS 与 Android 移动端速记联动' },
          { time: '11:15', seconds: 675, label: '冲突排查与定时备份保险机制' },
        ],
        freePreview: true,
      },
      {
        episodeNumber: 6,
        slug: 'ep-06-ai-knowledge-workflow',
        title: '第 06 集：本地知识库联动 AI 提炼、语义检索与长文输出',
        duration: '11:45',
        durationSeconds: 705,
        summary:
          '演示如何利用 Copilot / Smart Connections 与本地大模型或国产 API，在不泄露隐私的前提下实现知识库问答与文章起草。',
        videoProvider: 'bilibili',
        videoId: 'BV1ObsidianEp06',
        embedUrl: 'https://player.bilibili.com/player.html?bvid=BV1ObsidianEp06&high_quality=1',
        watchUrl: 'https://www.bilibili.com/video/BV1ObsidianEp06',
        keyTakeaways: [
          '通过 Smart Connections 本地向量索引，写作时自动在侧边栏浮现历史相关笔记',
          '为长文大纲、会议纪要与文献摘要定制结构化 Prompt 模板',
          '坚持「人写核心观点、AI 做关联检索与润色」，守住第二大脑的思考主权',
        ],
        notesMarkdown: `## 本地知识库 × AI 实操架构

1. **语义联想（Smart Connections）**：在本地为你的 Markdown 笔记生成嵌入向量，当你撰写一篇新评测时，侧边栏会实时推荐 3 个月前记下的相关片段。
2. **上下文问答（Copilot）**：支持接入本地 Ollama（完全断网运行）或兼容 OpenAI 接口的云端模型，直接对 \`[[当前笔记]]\` 或整个标签集合提问。
3. **从收集到输出**：
   - 收集：网页剪藏入 \`00-Inbox\`
   - 消化：用自己的话提炼 3 条核心洞见
   - 输出：让 AI 基于你的 5 篇相关原子笔记梳理大纲，再人工精修定稿。`,
        timestamps: [
          { time: '00:00', seconds: 0, label: '为什么结构化笔记是 AI 时代最好的个人资产' },
          { time: '02:50', seconds: 170, label: 'Smart Connections 自动发现沉睡历史笔记' },
          { time: '06:40', seconds: 400, label: '连接本地 Ollama 与兼容 API 实现私有问答' },
          { time: '09:45', seconds: 585, label: '6 集全套课程毕业总结与进阶路线' },
        ],
        freePreview: true,
      },
    ],
  },
  {
    id: 'series-cn-win11',
    slug: 'windows11-power-workflow',
    siteTarget: 'cn',
    title: 'Windows 11 极客效率自动化实战（PowerToys + ShareX + Everything）',
    subtitle: '微软官方增强套件、毫秒级检索、自动化截图标注与跨端快传的 6 集装机调优全集',
    summary:
      '重装 Windows 11 后如何在一小时内把系统调教成高效纯净的生产力工作站？本套 6 集实战课程串讲 PowerToys、ShareX、Everything、Listary 与 LocalSend 的深度联动技巧，全程零广告、全开源免费。',
    coverTheme: 'windows-cyan',
    accentColor: '#0EA5E9',
    difficulty: 'intermediate',
    status: 'completed',
    relatedAppSlugs: ['powertoys', 'sharex', 'everything', 'listary', 'localsend'],
    instructor: '林澈 · 软件测评君编辑部',
    updatedAt: '2026-12-01',
    episodes: [
      {
        episodeNumber: 1,
        slug: 'ep-01-powertoys-fancyzones',
        title: '第 01 集：PowerToys 必开 6 大模块与超宽屏 FancyZones 窗口编排',
        duration: '10:30',
        durationSeconds: 630,
        summary:
          '告别 Windows 默认二分屏局限！用微软开源套件 PowerToys 打造带鱼屏/双屏自定义分区、OCR 屏幕取字与置顶窗口。',
        videoProvider: 'bilibili',
        videoId: 'BV1Win11Ep01',
        embedUrl: 'https://player.bilibili.com/player.html?bvid=BV1Win11Ep01&high_quality=1',
        watchUrl: 'https://www.bilibili.com/video/BV1Win11Ep01',
        keyTakeaways: [
          'FancyZones 支持按住 Shift 拖拽自动吸附至三栏/四栏自定义网格',
          'Text Extractor（Win+Shift+T）离线 OCR 提取图片与视频中不可复制的文字',
          'Always On Top（Win+Ctrl+T）一键置顶参考窗口并显示高亮边框',
        ],
        notesMarkdown: `## PowerToys 高频模块速查

| 模块名 | 默认快捷键 | 核心场景 |
| --- | --- | --- |
| **FancyZones** | \`Win + Shift + ~\` | 2K/4K/带鱼屏自定义窗口分区 |
| **Text Extractor** | \`Win + Shift + T\` | 离线截屏识别文字（支持中英文） |
| **Color Picker** | \`Win + Shift + C\` | 全屏吸色并直接复制 HEX/RGB |
| **Always On Top** | \`Win + Ctrl + T\` | 任意窗口置顶对比参考资料 |
| **Quick Accent / Paste as Plain Text** | \`Win + Ctrl + Alt + V\` | 无格式纯文本粘贴 |

\`\`\`powershell
winget install Microsoft.PowerToys --source winget
\`\`\``,
        timestamps: [
          { time: '00:00', seconds: 0, label: 'Winget 一键安装与精简不需要的模块' },
          { time: '02:40', seconds: 160, label: 'FancyZones 超宽屏三栏生产力布局实操' },
          { time: '06:25', seconds: 385, label: 'Text Extractor 离线 OCR 与屏幕取色器' },
          { time: '08:50', seconds: 530, label: '纯文本粘贴与窗口置顶组合技' },
        ],
        freePreview: true,
      },
      {
        episodeNumber: 2,
        slug: 'ep-02-powertoys-run-vs-listary',
        title: '第 02 集：PowerToys Run 与 Listary 打造全局键盘启动器',
        duration: '09:15',
        durationSeconds: 555,
        summary:
          '双手不离键盘启动软件、汇率换算、查进程杀卡死任务，并用 Listary 在「打开/保存」文件弹窗中瞬间跳转目录。',
        videoProvider: 'bilibili',
        videoId: 'BV1Win11Ep02',
        embedUrl: 'https://player.bilibili.com/player.html?bvid=BV1Win11Ep02&high_quality=1',
        watchUrl: 'https://www.bilibili.com/video/BV1Win11Ep02',
        keyTakeaways: [
          'Alt+Space 唤起 PowerToys Run，支持公式计算、单位换算与命令行直达',
          'Listary 在微信发文件、PS 保存等对话框内直接搜文件名并 Ctrl+G 瞬移路径',
          '合理配置自定义网页搜索关键词（如 gh、bd、mdn），省去开浏览器再找搜索框',
        ],
        notesMarkdown: `## 启动器效率对比与分工

- **PowerToys Run**：开源免费、与 Windows 设置和计算器深度集成，适合应用启动、算式计算（\`=1920/16*9\`）、快速杀进程。
- **Listary**：独门绝技是接管 Windows 文件打开/保存对话框，按 \`Ctrl + G\` 直接把对话框路径同步到当前打开的资源管理器目录。`,
        timestamps: [
          { time: '00:00', seconds: 0, label: '为什么键盘启动器能省下每天 30% 的鼠标移动' },
          { time: '02:10', seconds: 130, label: 'PowerToys Run 插件与前缀指令大全' },
          { time: '05:35', seconds: 335, label: 'Listary 文件对话框 Ctrl+G 瞬移演示' },
          { time: '07:50', seconds: 470, label: '快捷键冲突避坑方案' },
        ],
        freePreview: true,
      },
      {
        episodeNumber: 3,
        slug: 'ep-03-everything-instant-search',
        title: '第 03 集：Everything 毫秒级全盘检索与高阶筛选语法',
        duration: '08:55',
        durationSeconds: 535,
        summary:
          '彻底弃用慢如蜗牛的资源管理器搜索框！掌握 Everything 的 NTFS USN 日志索引原理与 8 条高效筛选语法。',
        videoProvider: 'bilibili',
        videoId: 'BV1Win11Ep03',
        embedUrl: 'https://player.bilibili.com/player.html?bvid=BV1Win11Ep03&high_quality=1',
        watchUrl: 'https://www.bilibili.com/video/BV1Win11Ep03',
        keyTakeaways: [
          '百万文件建索引不到 2 秒，常驻内存仅 15~30MB',
          '熟练使用 ext:、dm:today、size:>500mb、path: 等前缀一秒揪出大文件',
          '配合工具栏集成与快捷键唤起，替代系统搜索框',
        ],
        notesMarkdown: `## Everything 8 条必背高阶语法

- \`ext:pdf;docx 季度汇报\` — 仅搜索 PDF 和 Word 文档
- \`dm:thisweek\` — 只看本周修改过的文件
- \`size:>1gb\` — 一秒找出占用硬盘的超大文件
- \`!node_modules !dist\` — 排除前端依赖目录干扰
- \`parent:D:\\Downloads\` — 仅搜索下载目录当前层级`,
        timestamps: [
          { time: '00:00', seconds: 0, label: '为什么 Everything 能比系统搜索快 1000 倍' },
          { time: '02:05', seconds: 125, label: '排除无用缓存目录与开机静默服务设置' },
          { time: '04:30', seconds: 270, label: '8 条高阶搜索语法现场演示' },
          { time: '07:20', seconds: 440, label: '与任务栏和 Listary 联动' },
        ],
        freePreview: true,
      },
      {
        episodeNumber: 4,
        slug: 'ep-04-sharex-automation',
        title: '第 04 集：ShareX 截图自动打码、滚动长图与图床自动化流水线',
        duration: '12:20',
        durationSeconds: 740,
        summary:
          '把截图升级成自动化工作流：一次快捷键完成区域截取、高清标注、敏感信息马赛克、压缩并自动复制 Markdown 图片链接。',
        videoProvider: 'bilibili',
        videoId: 'BV1Win11Ep04',
        embedUrl: 'https://player.bilibili.com/player.html?bvid=BV1Win11Ep04&high_quality=1',
        watchUrl: 'https://www.bilibili.com/video/BV1Win11Ep04',
        keyTakeaways: [
          '配置「截图后任务」：自动打开编辑器 → 复制到剪贴板 → 按年月归档保存',
          '内置 FFmpeg 一键录制 MP4/GIF 动图，写教程和提 Bug 效率倍增',
          '配合 S3/R2/对象存储自定义上传器，写博客贴图零手动拖拽',
        ],
        notesMarkdown: `## ShareX 推荐黄金任务链

1. **快捷键绑定**：将「捕获区域」绑定为 \`F1\` 或 \`Alt + A\`，与日常习惯无缝衔接。
2. **截图后动作（After capture tasks）**：勾选 \`打开图像编辑器\` + \`复制到剪贴板\` + \`保存图像到文件\`。
3. **高效标注工具**：数字序号步骤气泡（\`Step\`）、高斯模糊（\`Blur\`）、高亮框选，做图文教程极其清爽。`,
        timestamps: [
          { time: '00:00', seconds: 0, label: 'ShareX 界面汉化与新手最简配置' },
          { time: '03:15', seconds: 195, label: '截图标注、步骤序号与一键马赛克' },
          { time: '07:05', seconds: 425, label: '录制轻量 GIF 与滚动长截图技巧' },
          { time: '10:00', seconds: 600, label: '自定义图床自动返回 Markdown 链接' },
        ],
        freePreview: true,
      },
      {
        episodeNumber: 5,
        slug: 'ep-05-localsend-lan-flow',
        title: '第 05 集：LocalSend 打通 Win / Mac / iOS / Android 局域网原画快传',
        duration: '07:50',
        durationSeconds: 470,
        summary:
          '彻底摆脱微信文件传输助手压缩画质与 200MB 限制！用开源 LocalSend 实现多设备局域网满速加密互传。',
        videoProvider: 'bilibili',
        videoId: 'BV1Win11Ep05',
        embedUrl: 'https://player.bilibili.com/player.html?bvid=BV1Win11Ep05&high_quality=1',
        watchUrl: 'https://www.bilibili.com/video/BV1Win11Ep05',
        keyTakeaways: [
          '基于局域网 TLS 加密直连，不经过任何外网服务器，百兆 Wi-Fi 实测 60MB/s+',
          '开启「快速保存（收藏设备自动接收）」，手机拍完图一秒落盘电脑桌面',
          '支持整文件夹传输与纯文本剪贴板互发，替代跨平台 AirDrop',
        ],
        notesMarkdown: `## LocalSend 零摩擦配置技巧

- **固定设备昵称与收藏列表**：在电脑端和手机端开启 \`快速保存 → 仅限收藏设备\`，互相添加收藏后无需每次点确认。
- **Windows 防火墙放行**：若设备互相搜不到，确认当前 Wi-Fi 网络配置为 **专用网络（Private）** 并放行 UDP/TCP \`53317\` 端口。`,
        timestamps: [
          { time: '00:00', seconds: 0, label: '为什么微信传输助手不适合传高清素材' },
          { time: '01:55', seconds: 115, label: 'Win/Mac/iPhone/Android 四端互传实测' },
          { time: '04:40', seconds: 280, label: '配置收藏设备自动静默接收' },
          { time: '06:20', seconds: 380, label: '局域网搜索不到设备的 3 步排查法' },
        ],
        freePreview: true,
      },
      {
        episodeNumber: 6,
        slug: 'ep-06-winget-reinstall-script',
        title: '第 06 集：用 Winget 一键导出/恢复全套纯净装机脚本',
        duration: '09:30',
        durationSeconds: 570,
        summary:
          '把整套效率工具打包成一份 JSON 清单，下次换新电脑或重装系统只需一行 PowerShell 命令自动静默装好全部开源软件。',
        videoProvider: 'bilibili',
        videoId: 'BV1Win11Ep06',
        embedUrl: 'https://player.bilibili.com/player.html?bvid=BV1Win11Ep06&high_quality=1',
        watchUrl: 'https://www.bilibili.com/video/BV1Win11Ep06',
        keyTakeaways: [
          '使用 winget export -o apps.json 一键备份当前机器软件清单',
          '使用 winget upgrade --all 集中检查并安全更新全部官方原版包',
          '彻底告别第三方下载站高速下载器捆绑陷阱',
        ],
        notesMarkdown: `## 一键装机 PowerShell 清单

\`\`\`powershell
# 安装软件测评君 Windows 核心效率套件
winget install -e --id Microsoft.PowerToys
winget install -e --id ShareX.ShareX
winget install -e --id voidtools.Everything
winget install -e --id LocalSend.LocalSend
winget install -e --id Obsidian.Obsidian
winget install -e --id Bitwarden.Bitwarden

# 一键导出与批量升级
winget export -o my-setup.json
winget upgrade --all
\`\`\``,
        timestamps: [
          { time: '00:00', seconds: 0, label: '包管理器思维：告别浏览器满世界找安装包' },
          { time: '02:30', seconds: 150, label: '编写并执行一键静默装机脚本' },
          { time: '05:50', seconds: 350, label: 'winget export 与 import 换机迁移演示' },
          { time: '08:05', seconds: 485, label: 'Windows 11 全集效率方案总结' },
        ],
        freePreview: true,
      },
    ],
  },
  {
    id: 'series-cn-macos',
    slug: 'macos-clean-setup',
    siteTarget: 'cn',
    title: 'macOS 新机必装与纯净工作流全集',
    subtitle: 'Raycast、Rectangle、Bob、IINA、VidHub 与 Pearcleaner 打造原生丝滑 Apple Silicon 桌面',
    summary:
      '刚拿到新 MacBook 或准备重整 macOS 系统？这套 5 集连载课程精选全网口碑顶级的原生开源与独立精品软件，涵盖启动器、分屏、划词 OCR 翻译、本地影音库搭建以及无残留深度卸载与菜单栏监控。',
    coverTheme: 'macos-indigo',
    accentColor: '#6366F1',
    difficulty: 'beginner',
    status: 'completed',
    relatedAppSlugs: [
      'raycast',
      'rectangle',
      'bob-translate',
      'iina',
      'vidhub',
      'pearcleaner',
      'stats-macos',
    ],
    instructor: '林澈 · 软件测评君编辑部',
    updatedAt: '2026-12-01',
    episodes: [
      {
        episodeNumber: 1,
        slug: 'ep-01-raycast-and-rectangle',
        title: '第 01 集：Raycast 替代聚焦搜索 + Rectangle 极速分屏布局',
        duration: '11:10',
        durationSeconds: 670,
        summary:
          '演示如何把 Spotlight 升级为全能 Raycast，配置剪贴板历史、文本片段与窗口快捷键，并搭配开源 Rectangle 实现丝滑分屏。',
        videoProvider: 'bilibili',
        videoId: 'BV1MacOSEp01',
        embedUrl: 'https://player.bilibili.com/player.html?bvid=BV1MacOSEp01&high_quality=1',
        watchUrl: 'https://www.bilibili.com/video/BV1MacOSEp01',
        keyTakeaways: [
          'Raycast 免费版即内置剪贴板历史、Snippets 文本片段、窗口管理与扩展商店',
          'Rectangle 极轻量开源，适合习惯传统快捷键或鼠标拖拽边缘贴靠的用户',
          '一条 Homebrew Cask 命令批量装齐所有 Apple Silicon 原生软件',
        ],
        notesMarkdown: `## Homebrew 一键安装本集工具

\`\`\`bash
brew install --cask raycast rectangle
\`\`\`

### Raycast 必配 3 个习惯
1. 将系统自带聚焦搜索 \`Cmd + Space\` 让位给 Raycast。
2. 为 **Clipboard History** 绑定 \`Option + V\`，随时回溯过去 3 个月复制过的代码与图片。
3. 为常用邮箱、地址、Markdown 模板创建 **Snippets**（如输入 \`;email\` 自动展开）。`,
        timestamps: [
          { time: '00:00', seconds: 0, label: '安装 Homebrew 与 Apple Silicon 原生核验' },
          { time: '02:35', seconds: 155, label: 'Raycast 替代 Spotlight 与剪贴板历史实战' },
          { time: '06:50', seconds: 410, label: 'Rectangle 分屏与 Raycast 窗口管理取舍' },
          { time: '09:30', seconds: 570, label: '高频快捷键肌肉记忆清单' },
        ],
        freePreview: true,
      },
      {
        episodeNumber: 2,
        slug: 'ep-02-bob-ocr-translation',
        title: '第 02 集：Bob 划词翻译、截图静默 OCR 与多引擎对照',
        duration: '08:40',
        durationSeconds: 520,
        summary:
          '读英文技术文档与看海外视频教程的神器！演示 Bob 的多引擎聚合翻译、截图静默识别文字以及兼容 LLM 语境润色。',
        videoProvider: 'bilibili',
        videoId: 'BV1MacOSEp02',
        embedUrl: 'https://player.bilibili.com/player.html?bvid=BV1MacOSEp02&high_quality=1',
        watchUrl: 'https://www.bilibili.com/video/BV1MacOSEp02',
        keyTakeaways: [
          '支持划词翻译、截图翻译、输入翻译三大入口，全系统任意 App 通用',
          '「静默截图 OCR」识别后不弹窗直接进剪贴板，抄写报错与 PDF 表格极快',
          '同时开启传统词典与大模型引擎，兼顾词汇准确度与长难句语境',
        ],
        notesMarkdown: `## Bob 高效快捷键推荐

| 动作 | 推荐快捷键 | 使用场景 |
| --- | --- | --- |
| 划词翻译 | \`Option + D\` | 选中网页/PDF 英文段落即刻释义 |
| 截图翻译 | \`Option + S\` | 翻译视频字幕、报错弹窗、设计稿文案 |
| 静默截图 OCR | \`Option + Shift + S\` | 直接提取图中文字到剪贴板，不打断思路 |`,
        timestamps: [
          { time: '00:00', seconds: 0, label: '为什么 Bob 是 macOS 翻译体验天花板' },
          { time: '02:20', seconds: 140, label: '配置多翻译引擎与插件生态' },
          { time: '05:15', seconds: 315, label: '静默 OCR 提取 PDF 公式与表格实战' },
          { time: '07:20', seconds: 440, label: '结合沉浸式翻译覆盖浏览器双语阅读' },
        ],
        freePreview: true,
      },
      {
        episodeNumber: 3,
        slug: 'ep-03-iina-vidhub-cinema',
        title: '第 03 集：IINA 本地播放器 + VidHub 打造私人网盘海报墙影院',
        duration: '10:50',
        durationSeconds: 650,
        summary:
          '在 Mac 上看 4K HDR 蓝光原盘与阿里云盘/SMB 影音库的最佳组合：IINA 负责本地极速解码，VidHub 负责精美海报墙与跨端同步进度。',
        videoProvider: 'bilibili',
        videoId: 'BV1MacOSEp03',
        embedUrl: 'https://player.bilibili.com/player.html?bvid=BV1MacOSEp03&high_quality=1',
        watchUrl: 'https://www.bilibili.com/video/BV1MacOSEp03',
        keyTakeaways: [
          'IINA 基于 mpv 内核且深度遵循 macOS 原生交互，支持画中画、在线匹配字幕',
          'VidHub 直连 SMB / WebDAV / 阿里云盘 / 115 / Emby，几秒刮削精美海报墙',
          'Mac 与 iPhone / iPad / Apple TV 通过 iCloud 自动同步观看进度',
        ],
        notesMarkdown: `## 影音双剑客分工

- **IINA（本地单文件）**：双击任意 \`.mkv / .mp4 / .flac\` 秒开，支持双字幕加载、硬解省电与触控板手势调音量进度。
- **VidHub（家庭媒体库）**：挂载 NAS 的 SMB/WebDAV 或云盘后自动刮削 TMDB 海报、演员表与分集简介，完美平替高价订阅播放器。`,
        timestamps: [
          { time: '00:00', seconds: 0, label: 'IINA 硬件解码、自动加载字幕与手势优化' },
          { time: '04:10', seconds: 250, label: 'VidHub 挂载 NAS 与网盘自动刮削海报墙' },
          { time: '07:45', seconds: 465, label: '开启 iCloud 进度同步联动 iPhone/iPad' },
          { time: '09:30', seconds: 570, label: '4K HDR 色彩与外挂字幕避坑指南' },
        ],
        freePreview: true,
      },
      {
        episodeNumber: 4,
        slug: 'ep-04-pearcleaner-stats',
        title: '第 04 集：Pearcleaner 无残留卸载与 Stats 菜单栏硬件实时监控',
        duration: '08:30',
        durationSeconds: 510,
        summary:
          '拒绝花几百元买商业清理全家桶！用两款高星开源 Swift 原生应用彻底管好 Mac 的存储残留、开机项与芯片温度功耗。',
        videoProvider: 'bilibili',
        videoId: 'BV1MacOSEp04',
        embedUrl: 'https://player.bilibili.com/player.html?bvid=BV1MacOSEp04&high_quality=1',
        watchUrl: 'https://www.bilibili.com/video/BV1MacOSEp04',
        keyTakeaways: [
          'Pearcleaner 自动扫描 ~/Library 隐藏缓存、偏好设置与孤儿残留文件',
          '开启「Sentinel 哨兵监控」后，将 App 拖入废纸篓即可自动弹窗提示清理残留',
          'Stats 实时显示 Apple Silicon CPU/GPU 负载、内存压力、网速与电池健康循环',
        ],
        notesMarkdown: `## 开源替代 CleanMyMac 黄金组合

\`\`\`bash
brew install --cask pearcleaner stats
\`\`\`

- **Pearcleaner**：开源免费，体积不足 10MB，支持一键清理卸载残留、查找陈年孤儿文件以及管理 Homebrew Cask。
- **Stats**：只开启你关心的 3 个模块（建议：\`CPU\`、\`RAM\`、\`Network\`），保持菜单栏清爽不拥挤。`,
        timestamps: [
          { time: '00:00', seconds: 0, label: '为什么 macOS 直接删 App 仍会留下 GB 级缓存' },
          { time: '02:15', seconds: 135, label: 'Pearcleaner 深度卸载与孤儿文件扫描' },
          { time: '05:20', seconds: 320, label: 'Stats 菜单栏监控模块极简排版' },
          { time: '07:20', seconds: 440, label: '电池健康与高耗电进程定位技巧' },
        ],
        freePreview: true,
      },
      {
        episodeNumber: 5,
        slug: 'ep-05-macos-brewfile-backup',
        title: '第 05 集：用 Brewfile 一键备份与同步整套 macOS 环境',
        duration: '09:05',
        durationSeconds: 545,
        summary:
          '将前四集所有工具与终端配置固化为一份 Brewfile，新 Mac 开箱一条命令全自动部署完毕。',
        videoProvider: 'bilibili',
        videoId: 'BV1MacOSEp05',
        embedUrl: 'https://player.bilibili.com/player.html?bvid=BV1MacOSEp05&high_quality=1',
        watchUrl: 'https://www.bilibili.com/video/BV1MacOSEp05',
        keyTakeaways: [
          'brew bundle dump 一键导出所有 Formula、Cask 与 Mac App Store 应用',
          '搭配 Raycast 导出设置文件与 Obsidian 仓库同步，实现 15 分钟无痛换机',
          '定期 brew upgrade 保持全机开源工具安全更新',
        ],
        notesMarkdown: `## 一键生成与恢复 Brewfile

\`\`\`bash
# 导出当前 macOS 全部已装 Homebrew 软件
brew bundle dump --file=~/Brewfile --force

# 在新 Mac 上一键全自动恢复
brew bundle --file=~/Brewfile
\`\`\``,
        timestamps: [
          { time: '00:00', seconds: 0, label: '把 macOS 环境当代码管理：Brewfile 介绍' },
          { time: '02:45', seconds: 165, label: '导出与精简个人 Brewfile 清单' },
          { time: '06:00', seconds: 360, label: '新机恢复演练与偏好设置同步' },
          { time: '08:00', seconds: 480, label: 'macOS 纯净工作流全集收官' },
        ],
        freePreview: true,
      },
    ],
  },
  {
    id: 'series-cn-mobile',
    slug: 'mobile-open-source-toolkit',
    siteTarget: 'cn',
    title: 'Android & iOS 无广告开源工具箱搭建指南',
    subtitle: 'Obtainium 直连 GitHub 更新、2FAS + Bitwarden 安全体系与纯净阅读影音 5 集连载',
    summary:
      '手机端广告开屏与隐私越权愈演愈烈？本套 5 集实战指南带你为 Android 与 iOS 搭建一套零开屏广告、代码开源可审计、跨设备加密同步的日常主力工具箱。',
    coverTheme: 'mobile-emerald',
    accentColor: '#10B981',
    difficulty: 'beginner',
    status: 'ongoing',
    relatedAppSlugs: [
      'obtainium',
      '2fas-auth',
      'bitwarden',
      'localsend',
      'legado',
      'goodlinks',
    ],
    instructor: '林澈 · 软件测评君编辑部',
    updatedAt: '2026-12-01',
    episodes: [
      {
        episodeNumber: 1,
        slug: 'ep-01-obtainium-github-updater',
        title: '第 01 集：Android 神器 Obtainium：直连 GitHub / F-Droid 自动追踪更新 APK',
        duration: '08:50',
        durationSeconds: 530,
        summary:
          '不用再手动隔三差五去 GitHub 翻 Release！教你用 Obtainium 统一订阅开源 Android 应用并自动核验签名更新。',
        videoProvider: 'bilibili',
        videoId: 'BV1MobileEp01',
        embedUrl: 'https://player.bilibili.com/player.html?bvid=BV1MobileEp01&high_quality=1',
        watchUrl: 'https://www.bilibili.com/video/BV1MobileEp01',
        keyTakeaways: [
          '直接粘贴 GitHub / GitLab / F-Droid 仓库地址，自动识别 arm64-v8a 正确架构包',
          '绕过被阉割或植入开屏广告的第三方应用商店渠道包',
          '支持导出订阅 JSON，换手机一键批量装回全部开源 App',
        ],
        notesMarkdown: `## Obtainium 新手必看 3 个技巧

1. **筛选正确架构**：在添加规则时勾选 \`仅匹配 arm64-v8a\`，避免下载通用大体积包或 x86 错误包。
2. **后台静默检测**：开启每日检查更新通知，搭配 Shizuku 更可实现免反复点击确认静默升级。
3. **必备订阅清单**：LocalSend、Aves 图库、Seal 视频下载、Breezy Weather、Legado 阅读均可一键接入。`,
        timestamps: [
          { time: '00:00', seconds: 0, label: '为什么开源 Android App 不建议去杂牌商店下' },
          { time: '02:15', seconds: 135, label: '添加第一个 GitHub 仓库并自动过滤 arm64 包' },
          { time: '05:25', seconds: 325, label: '批量导入精选开源清单 JSON' },
          { time: '07:30', seconds: 450, label: '配合 Shizuku 实现更丝滑的升级体验' },
        ],
        freePreview: true,
      },
      {
        episodeNumber: 2,
        slug: 'ep-02-bitwarden-2fas-security',
        title: '第 02 集：Bitwarden + 2FAS Auth 打造双保险开源账号安全体系',
        duration: '11:30',
        durationSeconds: 690,
        summary:
          '彻底告别「所有网站用同一个密码」的高危习惯！演示开源密码库 Bitwarden 与独立验证器 2FAS 的分离存储最佳实践。',
        videoProvider: 'bilibili',
        videoId: 'BV1MobileEp02',
        embedUrl: 'https://player.bilibili.com/player.html?bvid=BV1MobileEp02&high_quality=1',
        watchUrl: 'https://www.bilibili.com/video/BV1MobileEp02',
        keyTakeaways: [
          '坚持「密码与两步验证码分离存放」原则：Bitwarden 管密码，2FAS 管 TOTP 令牌',
          '配置系统级自动填充（iOS 密码自动填充 / Android Autofill），刷脸一秒登录',
          '导出加密备份文件离线保存，防止丢失主设备导致全部账号锁死',
        ],
        notesMarkdown: `## 安全体系黄金原则

- **主密码记忆法**：使用 4 个无关联中文拼音或英文单词组合（Diceware 密码短语），既好记又具备极高熵值。
- **双端独立备份**：
  1. Bitwarden 每季度导出一次「受密码保护的加密 JSON」存入离线加密 U 盘。
  2. 2FAS 开启 iCloud / Google Drive 端到端加密同步，并额外保留一份离线导出文件。`,
        timestamps: [
          { time: '00:00', seconds: 0, label: '为什么要把密码库和 2FA 验证码分开存放' },
          { time: '03:00', seconds: 180, label: 'Bitwarden 跨端自动填充与通行密钥配置' },
          { time: '06:50', seconds: 410, label: '2FAS Auth 迁移原有令牌与加密备份' },
          { time: '09:45', seconds: 585, label: '紧急恢复方案演练' },
        ],
        freePreview: true,
      },
      {
        episodeNumber: 3,
        slug: 'ep-03-localsend-mobile-transfer',
        title: '第 03 集：手机与电脑跨端无缝互传：LocalSend 与剪贴板接力实战',
        duration: '07:40',
        durationSeconds: 460,
        summary:
          '解决 iPhone 传 Windows、Android 传 MacBook 的世纪难题，演示照片 EXIF 原图无损批量导出与网页链接秒发。',
        videoProvider: 'bilibili',
        videoId: 'BV1MobileEp03',
        embedUrl: 'https://player.bilibili.com/player.html?bvid=BV1MobileEp03&high_quality=1',
        watchUrl: 'https://www.bilibili.com/video/BV1MobileEp03',
        keyTakeaways: [
          'iOS 与 Android 系统分享菜单直接呼出 LocalSend，不经第三方服务器中转',
          '完整保留 Live Photo、HEIC/RAW 原片与视频 4K 60fps 原始码率',
          '即使手机开热点给电脑，也能无路由器纯离线高速传输',
        ],
        notesMarkdown: `## 移动端高频实用场景

1. **高铁/出差无 Wi-Fi 互传**：手机开启个人热点让笔记本连上，打开 LocalSend 照样满速互传大文件，不消耗任何蜂窝流量。
2. **iOS 快捷分享**：在相册选中 50 张原图 → 点击分享 → 选择 LocalSend → 点选电脑，自动按拍摄日期完整归档。`,
        timestamps: [
          { time: '00:00', seconds: 0, label: '跨生态传文件的 3 大痛点与 LocalSend 解法' },
          { time: '02:00', seconds: 120, label: 'iPhone 与 Windows 批量互传原图实测' },
          { time: '04:45', seconds: 285, label: '无路由器热点离线快传演示' },
          { time: '06:20', seconds: 380, label: '文本链接快速接力技巧' },
        ],
        freePreview: true,
      },
      {
        episodeNumber: 4,
        slug: 'ep-04-legado-goodlinks-reading',
        title: '第 04 集：零广告沉浸阅读：Android 阅读 Legado 与 iOS GoodLinks 深度配置',
        duration: '10:05',
        durationSeconds: 605,
        summary:
          '告别信息流弹窗与排版灾难！用开源 Legado 打造极简电子书阅读器，用买断制 GoodLinks 构建离线网页稍后阅读库。',
        videoProvider: 'bilibili',
        videoId: 'BV1MobileEp04',
        embedUrl: 'https://player.bilibili.com/player.html?bvid=BV1MobileEp04&high_quality=1',
        watchUrl: 'https://www.bilibili.com/video/BV1MobileEp04',
        keyTakeaways: [
          'Legado 支持本地 EPUB/TXT 精排、自定义字体行距与 WebDAV 阅读进度同步',
          'GoodLinks 一次性买断支持 iPhone/iPad/Mac 三端 iCloud 同步，离线保存网页全文',
          '将优质长文高亮批注一键导出为 Markdown，回流进 Obsidian 第二大脑',
        ],
        notesMarkdown: `## 移动端沉浸阅读闭环

- **长篇书籍（Android）**：使用开源 \`Legado\` 导入本地 EPUB，配置霞鹜文楷字体 + 护眼米黄主题 + WebDAV 进度备份。
- **深度长文（iOS / macOS）**：看到好文章先通过 Safari 分享菜单存入 \`GoodLinks\`，通勤地铁上无广告离线精读，读完把高亮摘要一键导出 Markdown 归档。`,
        timestamps: [
          { time: '00:00', seconds: 0, label: '夺回注意力：为什么需要独立纯净阅读器' },
          { time: '02:30', seconds: 150, label: 'Legado 本地 EPUB 排版与字体美化实战' },
          { time: '06:00', seconds: 360, label: 'GoodLinks 离线抓正文与快捷键整理' },
          { time: '08:30', seconds: 510, label: '导出高亮笔记无缝衔接 Obsidian' },
        ],
        freePreview: true,
      },
      {
        episodeNumber: 5,
        slug: 'ep-05-mobile-privacy-checklist',
        title: '第 05 集：手机纯净度自查清单与电池后台优化实战',
        duration: '08:20',
        durationSeconds: 500,
        summary:
          '总结 Android 与 iOS 权限收紧、剪贴板读取拦截、DNS 净化与低功耗开源替代品清单，让主力机流畅多用三年。',
        videoProvider: 'bilibili',
        videoId: 'BV1MobileEp05',
        embedUrl: 'https://player.bilibili.com/player.html?bvid=BV1MobileEp05&high_quality=1',
        watchUrl: 'https://www.bilibili.com/video/BV1MobileEp05',
        keyTakeaways: [
          '用 Aves 图库、Breezy Weather、Seal 替代广告泛滥的系统或第三方工具',
          '逐项收紧「精确位置」「剪贴板自动读取」与「后台自启动」权限',
          '建立半年一次的极简 App 断舍离复盘习惯',
        ],
        notesMarkdown: `## 主力机纯净度 5 步体检清单

1. **相册与天气**：Android 替换成开源 \`Aves\` 与 \`Breezy Weather\`，无推荐流无追踪。
2. **剪贴板防护**：iOS 将非必要 App 的「从其他 App 粘贴」设为 **询问**；Android 开启剪贴板访问提醒。
3. **下载与媒体**：用 \`Seal\`（yt-dlp 内核）干净下载开源教学视频离线看。
4. **通知分级**：仅保留即时通讯与日程提醒，其余全部静默折叠。
5. **备份核验**：确认 Bitwarden / 2FAS / LocalSend 备份全部可用。`,
        timestamps: [
          { time: '00:00', seconds: 0, label: '5 步排查手机里的耗电与广告元凶' },
          { time: '02:20', seconds: 140, label: '高口碑开源工具平替全家桶演示' },
          { time: '05:10', seconds: 310, label: 'iOS 与 Android 关键隐私权限设置' },
          { time: '07:05', seconds: 425, label: '全集总结与后续更新预告' },
        ],
        freePreview: true,
      },
    ],
  },
];

export const GLOBAL_TUTORIAL_SERIES: TutorialSeries[] = [
  {
    id: 'series-global-obsidian',
    slug: 'obsidian-second-brain',
    siteTarget: 'global',
    title: 'Obsidian Zero-to-Second-Brain Complete Course',
    subtitle: 'Build a durable, local-first Markdown knowledge system across desktop and mobile in 4 episodes',
    summary:
      'Own your notes forever in plain Markdown files. This 4-episode series walks you through vault architecture, PARA + Maps of Content, five high-leverage community plugins, and zero-lock-in cross-device sync.',
    coverTheme: 'obsidian-nebula',
    accentColor: '#7C3AED',
    difficulty: 'beginner',
    status: 'completed',
    relatedAppSlugs: ['obsidian'],
    instructor: 'Alex Mercer · App Picks Editorial',
    updatedAt: '2026-12-01',
    episodes: [
      {
        episodeNumber: 1,
        slug: 'ep-01-local-vault-foundations',
        title: 'Episode 01: Local-First Vault Setup & Clean Attachment Rules',
        duration: '09:15',
        durationSeconds: 555,
        summary:
          'Create a future-proof local Markdown vault with clean relative asset paths, fast typography, and zero vendor lock-in.',
        videoProvider: 'youtube',
        videoId: 'dQw4w9WgXcQ',
        embedUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
        watchUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        keyTakeaways: [
          'Store every note as portable plain-text Markdown on your local disk',
          'Route image attachments to a clean ./assets subfolder automatically',
          'Master Cmd/Ctrl+O and Cmd/Ctrl+P for zero-mouse navigation',
        ],
        notesMarkdown: `## Episode 01 Setup Checklist

1. Create a clean vault folder outside overlapping cloud sync directories.
2. Under **Settings → Files & Links**, set attachment folder path to \`./assets\`.
3. Enable Live Preview and readable line length for distraction-free writing.`,
        timestamps: [
          { time: '00:00', seconds: 0, label: 'Why local-first Markdown beats cloud silos' },
          { time: '02:30', seconds: 150, label: 'Vault creation & attachment directory rules' },
          { time: '06:10', seconds: 370, label: 'Essential keyboard shortcuts' },
        ],
        freePreview: true,
      },
      {
        episodeNumber: 2,
        slug: 'ep-02-para-and-moc',
        title: 'Episode 02: Bi-Directional Links, PARA Folders & Maps of Content',
        duration: '10:40',
        durationSeconds: 640,
        summary:
          'Combine shallow PARA folders with Maps of Content (MOCs) so your knowledge base scales smoothly past 5,000 notes.',
        videoProvider: 'youtube',
        videoId: 'dQw4w9WgXcQ',
        embedUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
        watchUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        keyTakeaways: [
          'Keep folder depth shallow with 00-Inbox through 40-Archives',
          'Use MOC hub notes to organize complex research topics dynamically',
          'Reserve tags for workflow status rather than duplicating folders',
        ],
        notesMarkdown: `## Balanced PARA + MOC Blueprint

- \`00-Inbox\` for fast daily capture
- \`10-Projects\` for active deliverables with deadlines
- \`20-Areas\` for ongoing responsibilities
- \`30-Resources\` for evergreen reference notes and MOCs`,
        timestamps: [
          { time: '00:00', seconds: 0, label: 'Folders vs. links: finding the sweet spot' },
          { time: '03:20', seconds: 200, label: 'Creating your first Map of Content' },
          { time: '07:45', seconds: 465, label: 'Backlinks & unlinked mentions review' },
        ],
        freePreview: true,
      },
      {
        episodeNumber: 3,
        slug: 'ep-03-minimal-plugin-stack',
        title: 'Episode 03: The Restraint-First 5 Plugin Stack (Dataview, Templater & Tasks)',
        duration: '11:50',
        durationSeconds: 710,
        summary:
          'Keep startup sub-second by installing only five battle-tested plugins that turn Markdown frontmatter into live dashboards.',
        videoProvider: 'youtube',
        videoId: 'dQw4w9WgXcQ',
        embedUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
        watchUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        keyTakeaways: [
          'Query YAML Properties dynamically with Dataview tables',
          'Automate daily notes and reading templates via Templater',
          'Aggregate action items across every project with Tasks',
        ],
        notesMarkdown: `## Recommended 5-Plugin Core

| Plugin | Role |
| --- | --- |
| Dataview | Dynamic SQL-like views over Markdown properties |
| Templater | Dynamic timestamps & smart cursor templates |
| Calendar | Visual daily note navigation |
| Tasks | Vault-wide task rollups |
| Minimal Theme | Clean editorial typography |`,
        timestamps: [
          { time: '00:00', seconds: 0, label: 'Avoiding plugin bloat' },
          { time: '03:10', seconds: 190, label: 'Building a live Dataview project table' },
          { time: '08:00', seconds: 480, label: 'Templater daily workflow demo' },
        ],
        freePreview: true,
      },
      {
        episodeNumber: 4,
        slug: 'ep-04-cross-device-sync',
        title: 'Episode 04: Encrypted Cross-Device Sync Without Vendor Lock-In',
        duration: '10:05',
        durationSeconds: 605,
        summary:
          'Compare Syncthing, Remotely Save (S3/R2), iCloud Drive, and Obsidian Git across macOS, Windows, Linux, iOS, and Android.',
        videoProvider: 'youtube',
        videoId: 'dQw4w9WgXcQ',
        embedUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
        watchUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        keyTakeaways: [
          'Use end-to-end encryption when syncing over S3 or WebDAV',
          'Never run two sync engines against the same vault folder simultaneously',
          'Pair live sync with automated weekly Git snapshots for version history',
        ],
        notesMarkdown: `## Sync Decision Matrix

- **All-Apple**: iCloud Drive
- **Cross-Platform Desktop + Mobile**: Remotely Save + Cloudflare R2 / S3
- **Peer-to-Peer Privacy**: Syncthing`,
        timestamps: [
          { time: '00:00', seconds: 0, label: 'Sync architecture trade-offs' },
          { time: '03:40', seconds: 220, label: 'Configuring Remotely Save with S3' },
          { time: '07:30', seconds: 450, label: 'Preventing merge conflicts on mobile' },
        ],
        freePreview: true,
      },
    ],
  },
  {
    id: 'series-global-workflow',
    slug: 'open-source-cross-platform-workflow',
    siteTarget: 'global',
    title: 'Cross-Platform Open-Source Productivity Workflow',
    subtitle: 'LocalSend, Raycast, Bitwarden, Flameshot & IINA working together across macOS, Windows & Linux',
    summary:
      'Replace bloated proprietary suites with fast, transparent, zero-ad open-source tools. In 4 focused episodes, build a cohesive setup for LAN file transfer, launcher automation, password security, screenshots, and media playback.',
    coverTheme: 'windows-cyan',
    accentColor: '#0EA5E9',
    difficulty: 'intermediate',
    status: 'completed',
    relatedAppSlugs: ['localsend', 'raycast', 'bitwarden', 'flameshot', 'iina'],
    instructor: 'Alex Mercer · App Picks Editorial',
    updatedAt: '2026-12-01',
    episodes: [
      {
        episodeNumber: 1,
        slug: 'ep-01-localsend-universal-airdrop',
        title: 'Episode 01: LocalSend — Universal Encrypted AirDrop for Every OS',
        duration: '07:35',
        durationSeconds: 455,
        summary:
          'Transfer uncompressed 4K video, folders, and clipboard snippets across Windows, macOS, Linux, iOS, and Android at full Wi-Fi speed.',
        videoProvider: 'youtube',
        videoId: 'dQw4w9WgXcQ',
        embedUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
        watchUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        keyTakeaways: [
          '100% offline LAN TLS encryption with zero cloud intermediary',
          'Enable Quick Save for trusted favorite devices',
          'Works over mobile hotspot when traveling without Wi-Fi',
        ],
        notesMarkdown: `## Quick Install Commands

\`\`\`bash
# macOS
brew install --cask localsend

# Windows
winget install LocalSend.LocalSend
\`\`\``,
        timestamps: [
          { time: '00:00', seconds: 0, label: 'Installing LocalSend on all 5 platforms' },
          { time: '02:30', seconds: 150, label: 'Enabling Quick Save for favorite devices' },
          { time: '05:15', seconds: 315, label: 'Firewall port 53317 troubleshooting' },
        ],
        freePreview: true,
      },
      {
        episodeNumber: 2,
        slug: 'ep-02-raycast-keyboard-command',
        title: 'Episode 02: Raycast Keyboard Launcher, Snippets & Window Management',
        duration: '09:45',
        durationSeconds: 585,
        summary:
          'Replace Spotlight and three single-purpose utilities with Raycast clipboard history, quicklinks, and developer extensions.',
        videoProvider: 'youtube',
        videoId: 'dQw4w9WgXcQ',
        embedUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
        watchUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        keyTakeaways: [
          'Bind Clipboard History and Snippets to muscle-memory hotkeys',
          'Build custom Quicklinks for GitHub repos and documentation search',
          'Export encrypted settings for effortless machine migrations',
        ],
        notesMarkdown: `## High-Impact Raycast Extensions
- Clipboard History (built-in)
- Window Management (built-in)
- Kill Process & Color Picker`,
        timestamps: [
          { time: '00:00', seconds: 0, label: 'Replacing Spotlight cleanly' },
          { time: '03:15', seconds: 195, label: 'Snippets & Clipboard History workflow' },
          { time: '07:00', seconds: 420, label: 'Custom Quicklinks for engineers' },
        ],
        freePreview: true,
      },
      {
        episodeNumber: 3,
        slug: 'ep-03-bitwarden-passkeys',
        title: 'Episode 03: Bitwarden Vault Hygiene, Passkeys & Offline Backups',
        duration: '08:55',
        durationSeconds: 535,
        summary:
          'Configure Bitwarden across desktop browsers and mobile autofill with strong passphrase generation and quarterly encrypted exports.',
        videoProvider: 'youtube',
        videoId: 'dQw4w9WgXcQ',
        embedUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
        watchUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        keyTakeaways: [
          'Generate unique 20+ character passwords or Diceware passphrases per site',
          'Enable system-wide Passkey and autofill support on iOS and Android',
          'Keep an encrypted offline backup JSON for disaster recovery',
        ],
        notesMarkdown: `## Bitwarden Security Checklist
1. Enable hardware key or TOTP 2FA on your Bitwarden account.
2. Turn on browser unlock with biometrics / PIN.
3. Schedule a quarterly encrypted JSON backup.`,
        timestamps: [
          { time: '00:00', seconds: 0, label: 'Audited open-source vault architecture' },
          { time: '03:00', seconds: 180, label: 'Browser & mobile autofill configuration' },
          { time: '06:20', seconds: 380, label: 'Encrypted offline backup routine' },
        ],
        freePreview: true,
      },
      {
        episodeNumber: 4,
        slug: 'ep-04-flameshot-iina-media',
        title: 'Episode 04: Flameshot Vector Annotations & IINA Hardware-Decoded Playback',
        duration: '08:20',
        durationSeconds: 500,
        summary:
          'Capture crystal-clear bug reports and tutorials with Flameshot, then enjoy bloat-free 4K playback on macOS with IINA.',
        videoProvider: 'youtube',
        videoId: 'dQw4w9WgXcQ',
        embedUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
        watchUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        keyTakeaways: [
          'Annotate screenshots with step counters, arrows, and pixelate blur in one pass',
          'Use IINA mpv-powered playback for native macOS gesture & subtitle support',
          'Maintain all open-source apps effortlessly via Homebrew & Winget',
        ],
        notesMarkdown: `## Install Flameshot & IINA

\`\`\`bash
brew install --cask flameshot iina
\`\`\``,
        timestamps: [
          { time: '00:00', seconds: 0, label: 'Flameshot one-pass capture & blur workflow' },
          { time: '03:45', seconds: 225, label: 'IINA native macOS playback & subtitle sync' },
          { time: '06:40', seconds: 400, label: 'Series wrap-up & maintenance script' },
        ],
        freePreview: true,
      },
    ],
  },
];
