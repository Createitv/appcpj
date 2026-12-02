import fs from 'node:fs';
import path from 'node:path';
import type { SoftwareApp } from '@app-picks/shared';

function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

const iconCache = new Map<string, string | null>();

function readEmbeddedAppIcon(slug: string): string | null {
  if (iconCache.has(slug)) {
    return iconCache.get(slug) ?? null;
  }
  const iconPath = path.resolve(process.cwd(), 'public', 'icons', 'apps', `${slug}.svg`);
  if (!fs.existsSync(iconPath)) {
    iconCache.set(slug, null);
    return null;
  }
  const raw = fs.readFileSync(iconPath, 'utf8');
  // Scope gradient IDs per slug so embedded <svg> never collides
  const scoped = raw
    .replace(/id="bg"/g, `id="bg-${slug}"`)
    .replace(/url\(#bg\)/g, `url(#bg-${slug})`)
    .replace(
      /<svg[^>]*>/,
      '<svg x="22" y="24" width="46" height="46" viewBox="0 0 128 128">',
    );
  iconCache.set(slug, scoped);
  return scoped;
}

/**
 * Generates a unique, crisp, paper-editorial SVG cover thumbnail (160x107 aspect ratio)
 * per app as a data URI, embedding its bespoke vector App Icon cleanly on paper #FAFAFA.
 */
export function generateEditorialCoverDataUri(app: SoftwareApp): string {
  const seed = hashString(app.slug);
  const patternIndex = seed % 4;
  const accent = app.accentColor || '#242424';
  const safeName = app.name.slice(0, 14).replace(/[<>&"']/g, '');
  const safeBadge = app.iconBadge.replace(/[<>&"']/g, '');
  const safeVersion = `v${app.version}`.slice(0, 12).replace(/[<>&"']/g, '');

  let motif = '';
  if (patternIndex === 0) {
    motif = `
      <line x1="0" y1="80" x2="320" y2="80" stroke="#E5E5E5" stroke-width="1"/>
      <line x1="210" y1="0" x2="210" y2="214" stroke="#E5E5E5" stroke-width="1"/>
      <circle cx="265" cy="146" r="44" fill="none" stroke="${accent}" stroke-width="2" opacity="0.35"/>
      <circle cx="265" cy="146" r="18" fill="${accent}" opacity="0.16"/>
    `;
  } else if (patternIndex === 1) {
    motif = `
      <rect x="218" y="26" width="76" height="162" fill="#F2F2F2"/>
      <rect x="232" y="46" width="48" height="48" fill="${accent}" opacity="0.22"/>
      <line x1="24" y1="168" x2="196" y2="168" stroke="#E5E5E5" stroke-width="1"/>
    `;
  } else if (patternIndex === 2) {
    motif = `
      <path d="M210 0 L320 0 L320 214 L185 214 Z" fill="#F4F4F4"/>
      <rect x="230" y="34" width="62" height="62" rx="31" fill="${accent}" opacity="0.18"/>
      <rect x="246" y="50" width="30" height="30" rx="15" fill="${accent}" opacity="0.45"/>
    `;
  } else {
    motif = `
      <g stroke="#EAEAEA" stroke-width="1">
        <line x1="200" y1="0" x2="200" y2="214"/>
        <line x1="240" y1="0" x2="240" y2="214"/>
        <line x1="280" y1="0" x2="280" y2="214"/>
        <line x1="180" y1="70" x2="320" y2="70"/>
        <line x1="180" y1="140" x2="320" y2="140"/>
      </g>
      <rect x="236" y="66" width="48" height="48" fill="${accent}" opacity="0.24"/>
    `;
  }

  const embeddedIcon =
    readEmbeddedAppIcon(app.slug) ??
    `<rect x="24" y="26" width="40" height="40" rx="9" fill="${accent}"/>
     <text x="44" y="52" text-anchor="middle" fill="#FFFFFF" font-family="-apple-system,Segoe UI,sans-serif" font-size="16" font-weight="700">${safeBadge}</text>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 214" width="320" height="214">
    <rect width="320" height="214" fill="#FAFAFA"/>
    ${motif}
    ${embeddedIcon}
    <text x="24" y="122" fill="#242424" font-family="Georgia,serif" font-size="22" font-weight="700">${safeName}</text>
    <text x="24" y="150" fill="#6B6B6B" font-family="ui-monospace,Menlo,monospace" font-size="12">${safeVersion}</text>
    <rect x="24" y="178" width="44" height="4" rx="2" fill="${accent}" opacity="0.85"/>
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
