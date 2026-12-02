import {
  getCommercialAlternativeGuides,
  getVsComparisons,
  type Category,
  type PlatformOS,
  type SeedDataset,
  type SiteTargetConfig,
  type SoftwareApp,
  type TutorialEpisode,
  type TutorialSeries,
} from '@app-picks/shared';
import { formatOsLabel, formatSeconds } from '../config/sites.js';
import { isAlternativesIndexable, isOsCategoryIndexable } from './seo-gates.js';

export function renderAppMarkdownTwin(
  app: SoftwareApp,
  category: Category | undefined,
  alternatives: SoftwareApp[],
  config: SiteTargetConfig,
): string {
  const isCn = config.target === 'cn';
  const canonicalUrl = `${config.siteUrl}/app/${app.slug}/`;
  const lines: string[] = [];

  lines.push(`# ${app.name} — ${app.subtitle}`);
  lines.push('');
  lines.push(`> ${app.tldr}`);
  lines.push('');
  lines.push(`- Canonical HTML: ${canonicalUrl}`);
  lines.push(`- Category: ${category?.name ?? app.categorySlug}`);
  lines.push(`- Verified Date: ${app.verifiedDate}`);
  lines.push(`- Tested Environment: ${app.testedEnv}`);
  lines.push(`- Editorial Rating: ${app.rating}/5`);
  lines.push('');

  lines.push(isCn ? '## 核心参数与实测事实表' : '## Technical Fact Sheet');
  lines.push('');
  lines.push(isCn ? '| 规格项 | 实测详情 |' : '| Specification | Verified Details |');
  lines.push('| --- | --- |');
  lines.push(
    `| ${isCn ? '支持平台' : 'Platforms'} | ${app.platforms.map(formatOsLabel).join(', ')} |`,
  );
  lines.push(`| ${isCn ? '实测版本' : 'Version'} | ${app.version} |`);
  lines.push(`| ${isCn ? '安装包体积' : 'Size'} | ${app.sizeDisplay} |`);
  lines.push(`| ${isCn ? '系统要求' : 'OS Requirements'} | ${app.osRequirements} |`);
  lines.push(`| ${isCn ? '授权协议' : 'License'} | ${app.license} |`);
  lines.push(`| ${isCn ? '收费模式' : 'Pricing'} | ${app.pricingLabel} |`);
  lines.push(`| ${isCn ? '无广告状态' : 'Ad-Free'} | ${app.adFreeNote} |`);
  lines.push(`| ${isCn ? '网络依赖' : 'Network'} | ${app.networkRequirement} |`);
  lines.push(`| ${isCn ? '实测环境' : 'Tested Environment'} | ${app.testedEnv} |`);
  lines.push(`| ${isCn ? '官方地址' : 'Official URL'} | ${app.officialUrl} |`);
  if (app.githubUrl) {
    lines.push(`| GitHub | ${app.githubUrl} |`);
  }
  lines.push('');

  lines.push(isCn ? '## 推荐谁安装 vs 不适合谁' : '## Best For vs. Skip If');
  lines.push('');
  lines.push(isCn ? '### 推荐谁安装 (Best For)' : '### Best For');
  for (const item of app.bestFor) {
    lines.push(`- ${item}`);
  }
  lines.push('');
  lines.push(isCn ? '### 不适合谁 (Skip If)' : '### Skip If');
  for (const item of app.skipIf) {
    lines.push(`- ${item}`);
  }
  lines.push('');

  lines.push(isCn ? '## 编辑部深度实测' : '## Hands-On Review');
  lines.push('');
  lines.push(app.summary);
  lines.push('');
  lines.push(app.bodyMarkdown);
  lines.push('');

  if (app.video) {
    lines.push(isCn ? '## 视频教程与操作时间轴' : '## Video Walkthrough & Chapters');
    lines.push('');
    lines.push(`- Title: ${app.video.title}`);
    lines.push(`- Duration: ${app.video.durationDisplay} (${app.video.durationIso})`);
    lines.push(`- Watch URL: ${app.video.watchUrl}`);
    lines.push('');
    for (const ch of app.video.chapters) {
      lines.push(`- [${formatSeconds(ch.startOffset)}] **${ch.name}**: ${ch.summary}`);
    }
    lines.push('');
  }

  if (alternatives.length > 0) {
    const peers = [app, ...alternatives.slice(0, 3)];
    lines.push(
      isCn
        ? `## ${app.name} vs 同类平替横向对比`
        : `## ${app.name} vs. Alternatives Comparison`,
    );
    lines.push('');
    lines.push(
      isCn
        ? '| 软件 | 收费模式 | 开源 | 无广告 | 支持平台 | 评分 |'
        : '| App | Pricing | Open Source | Ad-Free | Platforms | Rating |',
    );
    lines.push('| --- | --- | --- | --- | --- | --- |');
    for (const peer of peers) {
      lines.push(
        `| ${peer.name} | ${peer.pricingLabel} | ${peer.openSource ? (isCn ? '是' : 'Yes') : isCn ? '否' : 'No'} | ${peer.adFree ? (isCn ? '是' : 'Yes') : isCn ? '否' : 'No'} | ${peer.platforms.map(formatOsLabel).join('/')} | ${peer.rating}/5 |`,
      );
    }
    lines.push('');
  }

  lines.push(isCn ? '## 常见问题解答 (FAQ)' : '## Frequently Asked Questions');
  lines.push('');
  for (const faq of app.faqs) {
    lines.push(`### ${faq.question}`);
    lines.push('');
    lines.push(faq.answer);
    lines.push('');
  }

  lines.push(isCn ? '## 下载渠道' : '## Verified Download Channels');
  lines.push('');
  for (const ch of app.downloadChannels) {
    const extras: string[] = [];
    if (ch.extractCode) extras.push(`${isCn ? '提取码' : 'Code'}: ${ch.extractCode}`);
    if (ch.installCommand) extras.push(`CLI: \`${ch.installCommand}\``);
    if (ch.note) extras.push(ch.note);
    lines.push(`- [${ch.label}](${ch.url})${extras.length ? ` — ${extras.join(' | ')}` : ''}`);
  }
  lines.push('');

  if (app.changelog.length > 0) {
    lines.push(isCn ? '## 版本更新历史' : '## Version Changelog');
    lines.push('');
    for (const rel of app.changelog) {
      lines.push(`- **v${rel.version}** (${rel.date}): ${rel.highlights.join('; ')}`);
    }
    lines.push('');
  }

  return lines.join('\n');
}

export function renderTutorialEpisodeMarkdownTwin(
  series: TutorialSeries,
  episode: TutorialEpisode,
  relatedApps: SoftwareApp[],
  config: SiteTargetConfig,
): string {
  const isCn = config.target === 'cn';
  const canonicalUrl = `${config.siteUrl}/tutorials/${series.slug}/${episode.slug}/`;
  const lines: string[] = [];

  lines.push(`# ${episode.title}`);
  lines.push('');
  lines.push(`> ${episode.summary}`);
  lines.push('');
  lines.push(`- ${isCn ? '所属连载系列' : 'Series'}: ${series.title} (${config.siteUrl}/tutorials/${series.slug}/)`);
  lines.push(`- ${isCn ? '集数' : 'Episode'}: #${episode.episodeNumber} / ${series.episodes.length}`);
  lines.push(`- ${isCn ? '时长' : 'Duration'}: ${episode.duration}`);
  lines.push(`- ${isCn ? '讲师' : 'Instructor'}: ${series.instructor}`);
  lines.push(`- Canonical HTML: ${canonicalUrl}`);
  lines.push('');

  lines.push(isCn ? '## 本集核心要点' : '## Key Takeaways');
  lines.push('');
  for (const item of episode.keyTakeaways) {
    lines.push(`- ${item}`);
  }
  lines.push('');

  if (episode.timestamps.length > 0) {
    lines.push(isCn ? '## 章节时间轴' : '## Chapter Timestamps');
    lines.push('');
    for (const ts of episode.timestamps) {
      lines.push(`- [${ts.time}] ${ts.label}`);
    }
    lines.push('');
  }

  lines.push(isCn ? '## 图文讲义与命令速查' : '## Lecture Notes & Cheatsheet');
  lines.push('');
  lines.push(episode.notesMarkdown);
  lines.push('');

  if (relatedApps.length > 0) {
    lines.push(isCn ? '## 本集涉及软件直达' : '## Featured Software in This Episode');
    lines.push('');
    for (const app of relatedApps) {
      lines.push(`- [${app.name}](${config.siteUrl}/app/${app.slug}/) — ${app.subtitle}`);
    }
    lines.push('');
  }

  return lines.join('\n');
}

export function renderLlmsTxt(
  dataset: SeedDataset,
  osCategoryPairs: Array<{ os: PlatformOS; category: Category; apps: SoftwareApp[] }>,
  alternativesMap: Map<string, SoftwareApp[]>,
  config: SiteTargetConfig,
): string {
  const isCn = config.target === 'cn';
  const lines: string[] = [];

  lines.push(`# ${config.siteName}`);
  lines.push('');
  lines.push(`> ${config.description}`);
  lines.push('');
  lines.push(
    isCn
      ? `完整结构化软件事实语料请直接抓取：[llms-full.txt](${config.siteUrl}/llms-full.txt)`
      : `For the complete structured software fact corpus in a single file, fetch [llms-full.txt](${config.siteUrl}/llms-full.txt).`,
  );
  lines.push('');

  lines.push(isCn ? '## 核心分区与工具索引 (.md 孪生页)' : '## Core Partitions & Tools (Markdown Twins)');
  lines.push('');
  lines.push(`- [${isCn ? '首页导览' : 'Home Index'}](${config.siteUrl}/index.md) (${config.siteUrl}/)`);
  lines.push(`- [${isCn ? 'AI 产品专区' : 'AI Tools Hub'}](${config.siteUrl}/ai.md) (${config.siteUrl}/ai/)`);
  lines.push(`- [${isCn ? '浏览器插件专区' : 'Browser Extensions Hub'}](${config.siteUrl}/extensions.md) (${config.siteUrl}/extensions/)`);
  lines.push(`- [${isCn ? '一键纯净装机命令生成器' : 'Clean Install Pack Generator'}](${config.siteUrl}/install-pack.md) (${config.siteUrl}/install-pack/)`);
  lines.push(`- [${isCn ? '开源免费软件精选' : 'Open Source Picks'}](${config.siteUrl}/open-source.md) (${config.siteUrl}/open-source/)`);
  lines.push(`- [${isCn ? '软件平替中心' : 'Software Alternatives Hub'}](${config.siteUrl}/alternatives.md) (${config.siteUrl}/alternatives/)`);
  lines.push(`- [${isCn ? 'A vs B 软件横向对比中心' : 'Head-to-Head Comparisons'}](${config.siteUrl}/vs.md) (${config.siteUrl}/vs/)`);
  lines.push(`- [${isCn ? '系列视频教程目录' : 'Video Courses'}](${config.siteUrl}/tutorials.md) (${config.siteUrl}/tutorials/)`);
  lines.push('');

  const guides = getCommercialAlternativeGuides(config.target);
  if (guides.length > 0) {
    lines.push(isCn ? '## 商业软件开源平替专题' : '## Commercial Software Replacement Guides');
    lines.push('');
    for (const g of guides) {
      lines.push(`- [${g.title}](${config.siteUrl}/alternatives/${g.slug}.md): ${g.tldr}`);
    }
    lines.push('');
  }

  const vsList = getVsComparisons(config.target);
  if (vsList.length > 0) {
    lines.push(isCn ? '## A vs B 深度横向对比 (8 维矩阵)' : '## Head-to-Head Comparisons (8 Dimensions)');
    lines.push('');
    for (const v of vsList) {
      lines.push(`- [${v.title}](${config.siteUrl}/vs/${v.pair}.md): ${v.tldr}`);
    }
    lines.push('');
  }

  lines.push(isCn ? '## 实测软件 Markdown 孪生页' : '## Verified Software Reviews (Markdown Twins)');
  lines.push('');
  for (const app of dataset.apps) {
    lines.push(
      `- [${app.name}](${config.siteUrl}/app/${app.slug}.md): ${app.tldr} (HTML: ${config.siteUrl}/app/${app.slug}/)`,
    );
  }
  lines.push('');

  if (dataset.tutorialSeries.length > 0) {
    lines.push(
      isCn
        ? '## 多集连载视频教程与讲义孪生页'
        : '## Multi-Episode Video Tutorial Courses (Markdown Twins)',
    );
    lines.push('');
    for (const series of dataset.tutorialSeries) {
      lines.push(
        `### [${series.title}](${config.siteUrl}/tutorials/${series.slug}/) (${series.episodes.length} ${isCn ? '集' : 'episodes'})`,
      );
      for (const ep of series.episodes) {
        lines.push(
          `- [${ep.title}](${config.siteUrl}/tutorials/${series.slug}/${ep.slug}.md) (${ep.duration}) — ${ep.summary}`,
        );
      }
      lines.push('');
    }
  }

  lines.push(isCn ? '## 精选合集' : '## Curated Collections');
  lines.push('');
  for (const topic of dataset.topics) {
    lines.push(
      `- [${topic.title}](${config.siteUrl}/collections/${topic.slug}/): ${topic.tldr}`,
    );
  }
  lines.push('');

  const indexableHubs = osCategoryPairs.filter((pair) =>
    isOsCategoryIndexable(pair.apps.length),
  );
  if (indexableHubs.length > 0) {
    lines.push(isCn ? '## 可索引 OS × 分类频道' : '## Indexable OS x Category Hubs');
    lines.push('');
    for (const hub of indexableHubs) {
      lines.push(
        `- [${formatOsLabel(hub.os)} ${hub.category.name}](${config.siteUrl}/${hub.os}/${hub.category.slug}/): ${hub.apps.length} ${isCn ? '款实测软件' : 'verified apps'}`,
      );
    }
    lines.push('');
  }

  const indexableAlts = dataset.apps.filter((app) =>
    isAlternativesIndexable((alternativesMap.get(app.slug) ?? []).length),
  );
  if (indexableAlts.length > 0) {
    lines.push(isCn ? '## 同类平替对比页' : '## Software Alternatives Hubs');
    lines.push('');
    for (const app of indexableAlts) {
      lines.push(
        `- [${app.name} ${isCn ? '平替对比' : 'Alternatives'}](${config.siteUrl}/alternatives/${app.slug}/)`,
      );
    }
    lines.push('');
  }

  return lines.join('\n');
}

export function renderLlmsFullTxt(
  dataset: SeedDataset,
  alternativesMap: Map<string, SoftwareApp[]>,
  config: SiteTargetConfig,
): string {
  const categoriesBySlug = new Map(dataset.categories.map((c) => [c.slug, c]));
  const appsBySlug = new Map(dataset.apps.map((a) => [a.slug, a]));
  const totalEpisodes = dataset.tutorialSeries.reduce((acc, s) => acc + s.episodes.length, 0);

  const sections: string[] = [
    `# ${config.siteName} — Full Structured Software & Tutorial Fact Corpus`,
    '',
    `> Site: ${config.siteUrl} | Target: ${config.target} | Language: ${config.lang} | Apps: ${dataset.apps.length} | Tutorial Series: ${dataset.tutorialSeries.length} (${totalEpisodes} episodes)`,
    '',
    '---',
    '',
  ];

  for (const app of dataset.apps) {
    const category = categoriesBySlug.get(app.categorySlug);
    const alts = alternativesMap.get(app.slug) ?? [];
    sections.push(renderAppMarkdownTwin(app, category, alts, config));
    sections.push('---');
    sections.push('');
  }

  for (const series of dataset.tutorialSeries) {
    const relatedApps = series.relatedAppSlugs
      .map((slug) => appsBySlug.get(slug))
      .filter((a): a is SoftwareApp => Boolean(a));
    for (const ep of series.episodes) {
      sections.push(renderTutorialEpisodeMarkdownTwin(series, ep, relatedApps, config));
      sections.push('---');
      sections.push('');
    }
  }

  return sections.join('\n');
}
