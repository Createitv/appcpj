import type { APIRoute } from 'astro';
import { INSTALL_PACK_APPS } from '@app-picks/shared';
import { SITE_TARGET, siteConfig } from '../config/sites.js';

export const GET: APIRoute = async () => {
  const isCn = SITE_TARGET === 'cn';
  const lines: string[] = [
    isCn
      ? `# 一键纯净装机命令生成器 — ${siteConfig.siteName}`
      : `# Clean Install Pack Generator — ${siteConfig.siteName}`,
    '',
    `> Canonical HTML: ${siteConfig.siteUrl}/install-pack/`,
    '',
    isCn
      ? '| 软件名称 | 简介 | Windows (Winget ID) | macOS (Homebrew Cask) | 开源 |'
      : '| App | Summary | Windows (Winget ID) | macOS (Homebrew Cask) | Open Source |',
    '| --- | --- | --- | --- | --- |',
  ];

  for (const app of INSTALL_PACK_APPS) {
    lines.push(
      `| ${app.name} | ${isCn ? app.taglineCn : app.taglineEn} | ${app.wingetId ? `\`${app.wingetId}\`` : '-'} | ${app.brewCask ? `\`${app.brewCask}\`` : '-'} | ${app.openSource ? (isCn ? '是' : 'Yes') : isCn ? '否' : 'No'} |`,
    );
  }
  lines.push('');

  return new Response(lines.join('\n'), {
    status: 200,
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
