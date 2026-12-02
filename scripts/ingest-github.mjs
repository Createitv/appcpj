#!/usr/bin/env node
/**
 * App Picks — GitHub Semi-Auto Ingestion CLI
 * Fetches repository metadata and latest release info from GitHub API and outputs
 * a structured SoftwareApp TypeScript/JSON draft ready for packages/shared or CMS.
 *
 * Usage:
 *   node scripts/ingest-github.mjs owner/repo [--json] [--out draft.json]
 */

import fs from 'node:fs';
import path from 'node:path';

const rawArgs = process.argv.slice(2);
const repoArg = rawArgs.find((a) => !a.startsWith('-'));
const asJson = rawArgs.includes('--json');
const outIdx = rawArgs.indexOf('--out');
const outPath = outIdx >= 0 ? rawArgs[outIdx + 1] : null;

if (!repoArg || !/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repoArg)) {
  console.error('Usage: node scripts/ingest-github.mjs <owner/repo> [--json] [--out path]');
  process.exit(1);
}

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'appcpj-ingest-cli/1.0',
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
};

async function fetchJson(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status} for ${url}`);
  }
  return res.json();
}

function slugify(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

async function main() {
  const repo = await fetchJson(`https://api.github.com/repos/${repoArg}`);
  let latestRelease = null;
  try {
    latestRelease = await fetchJson(`https://api.github.com/repos/${repoArg}/releases/latest`);
  } catch {
    // Repository may not publish GitHub Releases
  }

  const today = new Date().toISOString().slice(0, 10);
  const slug = slugify(repo.name || repoArg.split('/')[1]);
  const version = (latestRelease?.tag_name || '1.0.0').replace(/^v/i, '');
  const officialUrl = repo.homepage && /^https?:\/\//i.test(repo.homepage) ? repo.homepage : repo.html_url;
  const license = repo.license?.spdx_id && repo.license.spdx_id !== 'NOASSERTION'
    ? `${repo.license.spdx_id} 开源协议`
    : '开源协议（请核对仓库 LICENSE）';

  const topics = Array.isArray(repo.topics) ? repo.topics : [];
  const isAi = topics.some((t) => /ai|llm|ollama|gpt|whisper|mcp|rag/i.test(t));
  const isExt = topics.some((t) => /extension|chrome|firefox|userscript|browser/i.test(t));

  const draft = {
    id: `cn-${slug}`,
    slug,
    siteTarget: 'cn',
    name: repo.name,
    subtitle: repo.description || `${repo.name} 开源软件实测`,
    tldr: `${repo.name} 是一款在 GitHub 获 ${repo.stargazers_count} Star 的开源工具：${(repo.description || '待补充一句话实测定义').slice(0, 110)}`,
    summary: repo.description || '请补充编辑部真机上手体验摘要。',
    bodyMarkdown: `## 为什么推荐 ${repo.name}？\n\n${repo.description || '请补充实测场景分析。'}\n\n### 核心亮点\n\n- GitHub Stars: ${repo.stargazers_count}\n- 主要开发语言: ${repo.language || 'Cross-platform'}\n- 开源协议: ${license}`,
    platforms: ['windows', 'macos', 'linux'],
    categorySlug: isExt ? 'browser-extensions' : isAi ? 'ai-tools' : 'utilities',
    tags: Array.from(new Set(['开源免费', ...topics.slice(0, 5)])),
    version,
    sizeDisplay: '请补充安装包体积',
    osRequirements: 'Windows 10/11、macOS 12+、Linux',
    license,
    pricing: 'open-source',
    pricingLabel: '完全免费 · 开源无广告',
    adFree: true,
    adFreeNote: '零广告弹窗、开源可审计',
    networkRequirement: '请核实离线可用性',
    openSource: true,
    officialUrl,
    githubUrl: repo.html_url,
    sameAs: Array.from(new Set([officialUrl, repo.html_url])),
    testedEnv: 'Windows 11 + macOS 15 + Ubuntu 24.04 待实机核验',
    verifiedDate: today,
    publishedAt: today,
    updatedAt: today,
    rating: 4.8,
    reviewAuthor: '林澈 · 软件测评君编辑部',
    bestFor: ['需要开源免费、无广告替代方案的用户'],
    skipIf: ['待编辑部补充不适用场景'],
    downloadChannels: [
      { label: '官方网站 / 项目主页', url: officialUrl, channelType: 'official', note: '官方发布入口' },
      { label: 'GitHub Releases 开源发布页', url: `${repo.html_url}/releases`, channelType: 'github', note: `当前版本 v${version}` },
    ],
    faqs: [
      { question: `${repo.name} 是免费开源的吗？`, answer: `是的，${repo.name} 基于 ${license} 在 GitHub 公开源码，可免费下载使用。` },
    ],
    changelog: [
      {
        version,
        date: (latestRelease?.published_at || today).slice(0, 10),
        highlights: [latestRelease?.name || `发布 v${version}`],
      },
    ],
    alternativeSlugs: [],
    featured: false,
    readMinutes: 4,
    recommendCount: Math.min(500, Math.max(80, Math.round((repo.stargazers_count || 1000) / 100))),
    accentColor: '#242424',
    iconBadge: slug.slice(0, 2).toUpperCase(),
    sections: isExt ? ['extension'] : isAi ? ['ai', 'software'] : ['software'],
  };

  const output = asJson
    ? JSON.stringify(draft, null, 2)
    : `// Auto-generated draft from https://github.com/${repoArg} on ${today}\nexport const DRAFT_APP = ${JSON.stringify(draft, null, 2)};\n`;

  if (outPath) {
    const resolved = path.resolve(process.cwd(), outPath);
    fs.writeFileSync(resolved, output, 'utf8');
    console.log(`[ingest-github] Wrote draft for ${repoArg} (v${version}, ★${repo.stargazers_count}) -> ${resolved}`);
  } else {
    console.log(output);
  }
}

main().catch((err) => {
  console.error('[ingest-github] Error:', err instanceof Error ? err.message : String(err));
  process.exit(1);
});
