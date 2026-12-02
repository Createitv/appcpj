import type { APIRoute } from 'astro';
import { siteConfig } from '../config/sites.js';

export const GET: APIRoute = () => {
  const lines: string[] = [
    `# App Picks robots.txt (${siteConfig.target.toUpperCase()} target)`,
    `# Explicit crawler whitelist for Search Engines & AI/GEO Crawlers`,
    '',
  ];

  for (const bot of siteConfig.robotsAllowedBots) {
    lines.push(`User-agent: ${bot}`);
    lines.push('Allow: /');
    lines.push('');
  }

  lines.push('User-agent: *');
  lines.push('Allow: /');
  lines.push('Disallow: /pagefind/');
  lines.push('Disallow: /account/');
  lines.push('');
  lines.push(`Sitemap: ${siteConfig.siteUrl}/sitemap-index.xml`);
  lines.push(`# AI Corpus Index: ${siteConfig.siteUrl}/llms.txt`);
  lines.push('');

  return new Response(lines.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
