import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const siteTarget = process.env.SITE_TARGET === 'global' ? 'global' : 'cn';
const defaultSiteUrl =
  siteTarget === 'global' ? 'https://app-picks.dev' : 'https://app-picks.cn';
const siteUrl = process.env.SITE_URL || defaultSiteUrl;

export default defineConfig({
  site: siteUrl,
  output: 'static',
  trailingSlash: 'ignore',
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
  },
});
