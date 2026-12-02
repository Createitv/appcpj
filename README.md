# App Picks (软件测评君 · 开源软件发现与评测平台)

前后端分离、纯 Web、SEO + GEO（Generative Engine Optimization）双擎优化的开源软件发现与评测 Monorepo：

- **`packages/shared`**: 共享 TypeScript 类型、Zod Schema（`SoftwareApp`、`Category`、`TopicCollection`、`FaqItem`、`VideoTutorial`、`DownloadChannel`、`SiteTargetConfig`）及完整中/英双语种子数据集。
- **`apps/cms`**: **Payload CMS 3.x**（MIT）无头内容管理与 REST API，支持 `DEPLOY_ENV=sealos`（PostgreSQL + Sealos S3）与 `DEPLOY_ENV=cloudflare`（D1 + R2）双环境切换，内置 `Apps` / `Topics` 发布后自动触发 Astro 静态重建的 Webhook Hook。
- **`apps/web`**: **Astro 5.x SSG + Tailwind CSS v4 + Pagefind** 静态前端，支持单代码库双站构建：
  - `SITE_TARGET=cn`（默认，Sealos 部署）：类小众软件双栏信息流、系统中文无衬线字体零外部 CDN、B 站零预加载视频门面 + 时间轴、国内多渠道下载卡片（官网/GitHub/夸克/蓝奏）、Artalk 评论与 Umami 统计钩子。
  - `SITE_TARGET=global`（Cloudflare 部署）：Modern Indie Editorial 纯英文主题、Quick Verdict 卡片、YouTube Lite 门面、Homebrew/Winget 一键复制安装命令。

## 六层 SEO + GEO 架构

1. **Layer 1（Dual-View HTML + LLM Markdown Twin）**：每篇 `/app/[slug]/` 自动挂载 `<link rel="alternate" type="text/markdown" href="/app/[slug].md" />`，并生成 `/app/[slug].md`、`/llms.txt` 与 `/llms-full.txt`。
2. **Layer 2（RAG Chunk-Ready 六段式页面结构）**：80 字 Answer-First TL;DR → 原生语义 `<table>` 参数事实表 → 推荐谁装 / 不适合谁决策边界 → 零预加载视频门面与点击跳转时间轴 → 自动生成 `X vs 同类平替` 横向对比矩阵 → 自然语言 FAQ + 底部下载卡与更新记录。
3. **Layer 3（单一 `@graph` 实体互联 JSON-LD）**：单页联通 `WebSite`、`Organization`、`BreadcrumbList`、`SoftwareApplication`、`Review`（含实测 OS 环境 E-E-A-T）、`VideoObject`（含 `Clip` 章节）与 `FAQPage`。
4. **Layer 4（程序化频道 + Anti-Thin-Content 质量闸门）**：`/[os]/[category]/`（`< 3` 款软件）或 `/alternatives/[slug]/`（`< 2` 款平替）自动输出 `noindex, follow` 且剔除出分片 Sitemap（`sitemap-index.xml` → `sitemap-apps.xml` / `sitemap-topics.xml` / `sitemap-videos.xml`）。
5. **Layer 5（动态爬虫白名单 `robots.txt`）**：按 `SITE_TARGET` 精准放行国内主流搜索爬虫或海外 AI/搜索爬虫。
6. **Layer 6（增量索引推送 + 容器化部署）**：`scripts/seo-push.mjs`（Baidu Push + Bing IndexNow 增量 Diff 推送）与 `deploy/sealos/README.md` 完整部署手册。

## 本地开发与双站构建

```bash
# 安装依赖
pnpm install

# 启动国内中文站开发预览 (SITE_TARGET=cn)
pnpm dev

# 启动海外英文站开发预览 (SITE_TARGET=global)
pnpm dev:global

# 构建国内中文站 + Pagefind 中文分词索引
pnpm build:cn

# 构建海外英文站 + Pagefind 英文索引
pnpm build:global

# 本地静态预览最新构建产物
pnpm preview

# 全仓 TypeScript 类型检查
pnpm typecheck

# 增量 SEO 推送预览（Dry Run）
node scripts/seo-push.mjs --dry-run
```
