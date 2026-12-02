#!/usr/bin/env node
/**
 * App Picks — Layer 6 Incremental Indexing Push Script
 * Diffs newly built sitemap URLs against local state and pushes ONLY new/updated URLs
 * to Baidu Push API (cn) and Bing IndexNow API (cn + global).
 *
 * Usage:
 *   node scripts/seo-push.mjs --dry-run
 *   SITE_TARGET=cn BAIDU_PUSH_SITE=https://appcpj.com BAIDU_PUSH_TOKEN=xxx node scripts/seo-push.mjs
 *   SITE_TARGET=global INDEXNOW_HOST=app-picks.dev INDEXNOW_KEY=xxx node scripts/seo-push.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');

const args = new Set(process.argv.slice(2));
const dryRun = args.has('--dry-run');
const target = process.env.SITE_TARGET === 'global' ? 'global' : 'cn';
const distDir = path.resolve(repoRoot, process.env.DIST_DIR || 'apps/web/dist');
const cacheDir = path.resolve(repoRoot, '.seo-cache');
const cacheFile = path.join(cacheDir, `pushed-urls-${target}.json`);

function extractUrlsFromSitemapXml(xmlContent) {
  const entries = new Map();
  const urlBlocks = xmlContent.match(/<url>[\s\S]*?<\/url>/g) ?? [];
  for (const block of urlBlocks) {
    const locMatch = block.match(/<loc>(.*?)<\/loc>/);
    const modMatch = block.match(/<lastmod>(.*?)<\/lastmod>/);
    if (locMatch?.[1]) {
      entries.set(locMatch[1].trim(), modMatch?.[1]?.trim() ?? 'unknown');
    }
  }
  return entries;
}

function collectCurrentUrls() {
  const sitemapFiles = ['sitemap-apps.xml', 'sitemap-topics.xml'];
  const combined = new Map();

  for (const file of sitemapFiles) {
    const fullPath = path.join(distDir, file);
    if (!fs.existsSync(fullPath)) continue;
    const xml = fs.readFileSync(fullPath, 'utf8');
    for (const [loc, lastmod] of extractUrlsFromSitemapXml(xml)) {
      combined.set(loc, lastmod);
    }
  }
  return combined;
}

function loadPreviousCache() {
  if (!fs.existsSync(cacheFile)) return {};
  try {
    return JSON.parse(fs.readFileSync(cacheFile, 'utf8'));
  } catch {
    return {};
  }
}

async function pushBaidu(urls) {
  const site = process.env.BAIDU_PUSH_SITE;
  const token = process.env.BAIDU_PUSH_TOKEN;
  if (!site || !token) {
    console.log('[seo-push] Baidu skipped (BAIDU_PUSH_SITE or BAIDU_PUSH_TOKEN not set).');
    return false;
  }

  const endpoint = `http://data.zz.baidu.com/urls?site=${encodeURIComponent(site)}&token=${encodeURIComponent(token)}`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain' },
    body: urls.join('\n'),
  });
  const text = await res.text();
  console.log(`[seo-push] Baidu Push (${res.status}): ${text}`);
  return res.ok;
}

async function pushIndexNow(urls) {
  const host =
    process.env.INDEXNOW_HOST ||
    (target === 'cn' ? 'appcpj.com' : 'app-picks.dev');
  const key =
    process.env.INDEXNOW_KEY ||
    process.env.PUBLIC_INDEXNOW_KEY ||
    (target === 'cn' ? 'appcpj8f4e2b91c7d34a60b5e192837465abcd' : '');
  if (!host || !key) {
    console.log('[seo-push] IndexNow skipped (INDEXNOW_HOST or INDEXNOW_KEY not set).');
    return false;
  }

  const keyLocation =
    process.env.INDEXNOW_KEY_LOCATION || `https://${host}/${key}.txt`;

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host,
      key,
      keyLocation,
      urlList: urls,
    }),
  });
  const text = await res.text();
  console.log(`[seo-push] Bing IndexNow (${res.status}): ${text || 'Accepted'}`);
  return res.ok;
}

async function main() {
  const current = collectCurrentUrls();
  if (current.size === 0) {
    console.error(`[seo-push] No sitemap URLs found in ${distDir}. Run a web build first.`);
    process.exit(1);
  }

  const previous = loadPreviousCache();
  const changedUrls = [];

  for (const [loc, lastmod] of current.entries()) {
    if (previous[loc] !== lastmod) {
      changedUrls.push(loc);
    }
  }

  console.log(
    `[seo-push] Target=${target} | Total indexable URLs=${current.size} | Incremental diff=${changedUrls.length}`,
  );

  if (changedUrls.length === 0) {
    console.log('[seo-push] All indexable URLs are already up-to-date. Nothing to push.');
    return;
  }

  for (const url of changedUrls) {
    console.log(`  + ${url}`);
  }

  if (dryRun) {
    console.log('[seo-push] Dry-run enabled; skipped network requests and cache update.');
    return;
  }

  const baiduOk = await pushBaidu(changedUrls);
  const indexNowOk = await pushIndexNow(changedUrls);

  if (baiduOk || indexNowOk) {
    fs.mkdirSync(cacheDir, { recursive: true });
    const nextCache = Object.fromEntries(current.entries());
    fs.writeFileSync(cacheFile, JSON.stringify(nextCache, null, 2), 'utf8');
    console.log(`[seo-push] Saved incremental URL cache to ${cacheFile}`);
  }
}

main().catch((err) => {
  console.error('[seo-push] Fatal error:', err);
  process.exit(1);
});
