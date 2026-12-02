import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const webRoot = path.resolve(__dirname, '..');
const publicDir = path.join(webRoot, 'public');
const appIconsDir = path.join(publicDir, 'icons', 'apps');

const require = createRequire(import.meta.url);

function loadSharp() {
  const candidates = [
    'sharp',
    path.resolve(webRoot, '../cms/node_modules/sharp'),
    path.resolve(webRoot, '../../node_modules/sharp'),
  ];
  for (const candidate of candidates) {
    try {
      return require(candidate);
    } catch {
      // Try next candidate
    }
  }
  throw new Error('Unable to resolve sharp from workspace node_modules.');
}

/**
 * Builds a valid multi-frame ICO binary containing PNG-encoded frames (16x16 + 32x32).
 * Supported natively by all modern browsers, Windows, Baidu, Bing, and Googlebot.
 */
function buildIcoFromPngFrames(frames) {
  const count = frames.length;
  const headerSize = 6;
  const dirEntrySize = 16;
  let offset = headerSize + count * dirEntrySize;

  const header = Buffer.alloc(headerSize);
  header.writeUInt16LE(0, 0); // Reserved
  header.writeUInt16LE(1, 2); // Type: 1 = ICO
  header.writeUInt16LE(count, 4);

  const entries = [];
  for (const { size, buffer } of frames) {
    const entry = Buffer.alloc(dirEntrySize);
    entry.writeUInt8(size >= 256 ? 0 : size, 0); // Width
    entry.writeUInt8(size >= 256 ? 0 : size, 1); // Height
    entry.writeUInt8(0, 2); // Color palette
    entry.writeUInt8(0, 3); // Reserved
    entry.writeUInt16LE(1, 4); // Color planes
    entry.writeUInt16LE(32, 6); // Bits per pixel
    entry.writeUInt32LE(buffer.length, 8); // Image data size
    entry.writeUInt32LE(offset, 12); // Offset from start of file
    offset += buffer.length;
    entries.push(entry);
  }

  return Buffer.concat([header, ...entries, ...frames.map((f) => f.buffer)]);
}

/**
 * Editorial brand mark for 「软件测评君」 / App Picks:
 * #242424 ink squircle with crisp geometric verification check-prism + #FFC017 editorial sparkle.
 * Designed on a clean 128x128 grid so strokes remain razor-sharp at both 16px and 512px.
 */
const BRAND_FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128">
  <rect x="4" y="4" width="120" height="120" rx="28" fill="#242424"/>
  <!-- Subtle editorial inner hairline frame -->
  <rect x="13" y="13" width="102" height="102" rx="20" fill="none" stroke="#FFFFFF" stroke-opacity="0.14" stroke-width="2"/>
  <!-- Crisp geometric review prism / verified checkmark emblem -->
  <path d="M36 66 L55 85 L92 43" fill="none" stroke="#FFFFFF" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- Editorial gold sparkle star (matches #FFC017 Medium curated accent) -->
  <path d="M94 25 L97.2 32.8 L105 36 L97.2 39.2 L94 47 L90.8 39.2 L83 36 L90.8 32.8 Z" fill="#FFC017"/>
</svg>
`;

/**
 * Helper to wrap bespoke vector app artwork inside a crisp Apple-style squircle (128x128, rx=28).
 */
function squircleIcon({ bg1, bg2, body, stroke = 'rgba(255,255,255,0.16)' }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${bg1}"/>
      <stop offset="100%" stop-color="${bg2}"/>
    </linearGradient>
  </defs>
  <rect x="2" y="2" width="124" height="124" rx="28" fill="url(#bg)"/>
  <rect x="3" y="3" width="122" height="122" rx="27" fill="none" stroke="${stroke}" stroke-width="2"/>
  ${body}
</svg>
`;
}

/**
 * Bespoke vector icons for all 34 software entries across CN & Global datasets.
 */
const APP_ICON_SPECS = {
  // 1. LocalSend — LAN radar waves + central send node
  localsend: {
    bg1: '#14B8A6',
    bg2: '#0F766E',
    body: `
      <circle cx="64" cy="64" r="40" fill="none" stroke="#FFFFFF" stroke-opacity="0.32" stroke-width="5" stroke-dasharray="18 10"/>
      <circle cx="64" cy="64" r="26" fill="none" stroke="#FFFFFF" stroke-opacity="0.65" stroke-width="5.5"/>
      <circle cx="64" cy="64" r="11" fill="#FFFFFF"/>
      <circle cx="88" cy="40" r="6" fill="#CCFBF1"/>
      <circle cx="40" cy="88" r="5" fill="#99F6E4"/>
    `,
  },

  // 2. VidHub — Cinema film frame + play prism
  vidhub: {
    bg1: '#2563EB',
    bg2: '#1E3A8A',
    body: `
      <rect x="24" y="32" width="80" height="64" rx="14" fill="none" stroke="#FFFFFF" stroke-width="6"/>
      <circle cx="36" cy="44" r="3.5" fill="#93C5FD"/>
      <circle cx="36" cy="84" r="3.5" fill="#93C5FD"/>
      <circle cx="92" cy="44" r="3.5" fill="#93C5FD"/>
      <circle cx="92" cy="84" r="3.5" fill="#93C5FD"/>
      <polygon points="56,48 82,64 56,80" fill="#FFFFFF"/>
    `,
  },

  // 3. Immersive Translate — Dual bilingual overlapping 文 / A cards
  'immersive-translate': {
    bg1: '#F43F5E',
    bg2: '#BE123C',
    body: `
      <rect x="22" y="26" width="52" height="52" rx="12" fill="#FFFFFF"/>
      <text x="48" y="62" text-anchor="middle" fill="#BE123C" font-family="sans-serif" font-size="30" font-weight="800">文</text>
      <rect x="54" y="50" width="52" height="52" rx="12" fill="#FFE4E6" stroke="#BE123C" stroke-width="4"/>
      <text x="80" y="87" text-anchor="middle" fill="#9F1239" font-family="Georgia,serif" font-size="31" font-weight="700">A</text>
    `,
  },

  // 4. Pure Writer — Fountain feather nib + ink drop
  'pure-writer': {
    bg1: '#475569',
    bg2: '#1E293B',
    body: `
      <path d="M92 26 C64 30 42 52 34 86 L42 94 C76 86 98 64 102 36 Z" fill="#FFFFFF"/>
      <path d="M34 86 L24 102 L42 94 Z" fill="#CBD5E1"/>
      <line x1="48" y1="80" x2="88" y2="40" stroke="#334155" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="66" cy="62" r="4.5" fill="#334155"/>
    `,
  },

  // 5. Swiftgram — Crisp minimalist paper plane
  swiftgram: {
    bg1: '#38BDF8',
    bg2: '#0369A1',
    body: `
      <polygon points="24,62 102,30 86,98 58,76" fill="#FFFFFF"/>
      <polygon points="58,76 102,30 48,70" fill="#BAE6FD"/>
      <polygon points="58,76 54,96 70,84" fill="#7DD3FC"/>
    `,
  },

  // 6. Snipaste — Precision crop corners + floating pin
  snipaste: {
    bg1: '#3B82F6',
    bg2: '#1D4ED8',
    body: `
      <path d="M30 48 V30 H48 M80 30 H98 V48 M98 80 V98 H80 M48 98 H30 V80" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="46" y="46" width="36" height="36" rx="6" fill="#DBEAFE" fill-opacity="0.28" stroke="#FFFFFF" stroke-width="4"/>
      <circle cx="80" cy="48" r="8" fill="#FFC017"/>
    `,
  },

  // 7. Everything — Instant search magnifying lens + lightning spark
  everything: {
    bg1: '#F59E0B',
    bg2: '#B45309',
    body: `
      <circle cx="56" cy="56" r="27" fill="none" stroke="#FFFFFF" stroke-width="9"/>
      <line x1="76" y1="76" x2="100" y2="100" stroke="#FFFFFF" stroke-width="11" stroke-linecap="round"/>
      <polygon points="59,40 46,58 56,58 52,72 67,53 57,53" fill="#FEF3C7"/>
    `,
  },

  // 8. NanaZip — Crisp archive box + interlocking zipper teeth
  nanazip: {
    bg1: '#334155',
    bg2: '#0F172A',
    body: `
      <rect x="28" y="22" width="72" height="84" rx="12" fill="none" stroke="#FFFFFF" stroke-width="6.5"/>
      <rect x="56" y="26" width="8" height="8" rx="1.5" fill="#94A3B8"/>
      <rect x="64" y="34" width="8" height="8" rx="1.5" fill="#FFFFFF"/>
      <rect x="56" y="42" width="8" height="8" rx="1.5" fill="#94A3B8"/>
      <rect x="64" y="50" width="8" height="8" rx="1.5" fill="#FFFFFF"/>
      <rect x="54" y="64" width="20" height="24" rx="6" fill="#38BDF8"/>
      <circle cx="64" cy="78" r="4" fill="#0F172A"/>
    `,
  },

  // 9. TrafficMonitor — Speedometer arc + live upload/download pulse
  trafficmonitor: {
    bg1: '#10B981',
    bg2: '#047857',
    body: `
      <path d="M28 76 A36 36 0 1 1 100 76" fill="none" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="8" stroke-linecap="round"/>
      <path d="M28 76 A36 36 0 0 1 82 44" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round"/>
      <polyline points="34,86 50,86 57,68 67,94 76,78 94,78" fill="none" stroke="#D1FAE5" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="64" cy="64" r="6" fill="#FFFFFF"/>
    `,
  },

  // 10. PotPlayer — Bold play triangle inside cinema circle
  potplayer: {
    bg1: '#EAB308',
    bg2: '#A16207',
    body: `
      <circle cx="64" cy="64" r="38" fill="#FFFFFF" fill-opacity="0.16" stroke="#FFFFFF" stroke-width="6.5"/>
      <polygon points="53,43 88,64 53,85" fill="#FFFFFF"/>
    `,
  },

  // 11. Pearcleaner — Clean pear silhouette + sparkle stars
  pearcleaner: {
    bg1: '#22C55E',
    bg2: '#15803D',
    body: `
      <path d="M64 36 C74 36 78 48 82 58 C88 70 90 88 78 97 C70 103 58 103 50 97 C38 88 40 70 46 58 C50 48 54 36 64 36 Z" fill="#FFFFFF"/>
      <path d="M64 36 C64 26 72 20 80 22" fill="none" stroke="#DCFCE7" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M96 34 L98.5 40.5 L105 43 L98.5 45.5 L96 52 L93.5 45.5 L87 43 L93.5 40.5 Z" fill="#FEF08A"/>
    `,
  },

  // 12. IINA — Sleek macOS media play prism + audio wave bars
  iina: {
    bg1: '#6366F1',
    bg2: '#3730A3',
    body: `
      <rect x="26" y="34" width="76" height="60" rx="16" fill="#FFFFFF" fill-opacity="0.16" stroke="#FFFFFF" stroke-width="5"/>
      <polygon points="55,49 81,64 55,79" fill="#FFFFFF"/>
      <line x1="38" y1="54" x2="38" y2="74" stroke="#C7D2FE" stroke-width="5" stroke-linecap="round"/>
      <line x1="90" y1="54" x2="90" y2="74" stroke="#C7D2FE" stroke-width="5" stroke-linecap="round"/>
    `,
  },

  // 13. Rectangle — Precision split window grid
  rectangle: {
    bg1: '#14B8A6',
    bg2: '#115E59',
    body: `
      <rect x="24" y="28" width="80" height="72" rx="12" fill="none" stroke="#FFFFFF" stroke-width="6.5"/>
      <rect x="33" y="37" width="28" height="54" rx="5" fill="#FFFFFF"/>
      <rect x="68" y="37" width="27" height="24" rx="5" fill="#99F6E4"/>
      <rect x="68" y="67" width="27" height="24" rx="5" fill="#FFFFFF" fill-opacity="0.55"/>
    `,
  },

  // 14. Shottr — Crisp camera shutter aperture + pixel ruler
  shottr: {
    bg1: '#C2410C',
    bg2: '#7C2D12',
    body: `
      <circle cx="64" cy="64" r="34" fill="none" stroke="#FFFFFF" stroke-width="7"/>
      <circle cx="64" cy="64" r="14" fill="#FFFFFF"/>
      <line x1="64" y1="22" x2="64" y2="34" stroke="#FED7AA" stroke-width="6" stroke-linecap="round"/>
      <line x1="64" y1="94" x2="64" y2="106" stroke="#FED7AA" stroke-width="6" stroke-linecap="round"/>
      <line x1="22" y1="64" x2="34" y2="64" stroke="#FED7AA" stroke-width="6" stroke-linecap="round"/>
      <line x1="94" y1="64" x2="106" y2="64" stroke="#FED7AA" stroke-width="6" stroke-linecap="round"/>
    `,
  },

  // 15. Raycast — Iconic radiant burst / command ray
  raycast: {
    bg1: '#F43F5E',
    bg2: '#9F1239',
    body: `
      <polygon points="36,92 52,52 92,36 76,76" fill="#FFFFFF"/>
      <polygon points="24,104 42,74 54,86" fill="#FDA4AF"/>
      <line x1="76" y1="26" x2="88" y2="26" stroke="#FFE4E6" stroke-width="6" stroke-linecap="round"/>
      <line x1="102" y1="40" x2="102" y2="52" stroke="#FFE4E6" stroke-width="6" stroke-linecap="round"/>
    `,
  },

  // 16. Legado — Open book pages + reading bookmark ribbon
  legado: {
    bg1: '#EF4444',
    bg2: '#B91C1C',
    body: `
      <path d="M26 36 C42 32 56 36 64 44 C72 36 86 32 102 36 V92 C86 88 72 92 64 98 C56 92 42 88 26 92 Z" fill="#FFFFFF"/>
      <line x1="64" y1="44" x2="64" y2="96" stroke="#DC2626" stroke-width="4.5"/>
      <polygon points="78,34 90,34 90,62 84,56 78,62" fill="#FDE047"/>
    `,
  },

  // 17. Aves — Photo gallery mosaic tiles + sun/mountain frame
  aves: {
    bg1: '#0284C7',
    bg2: '#075985',
    body: `
      <rect x="24" y="28" width="80" height="72" rx="14" fill="#FFFFFF" fill-opacity="0.18" stroke="#FFFFFF" stroke-width="6"/>
      <circle cx="46" cy="50" r="8" fill="#FEF08A"/>
      <polygon points="30,90 56,60 74,78 86,66 98,90" fill="#FFFFFF"/>
    `,
  },

  // 18. Seal — Media download arrow inside circular seal ring
  seal: {
    bg1: '#A855F7',
    bg2: '#6B21A8',
    body: `
      <circle cx="64" cy="64" r="38" fill="none" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="6" stroke-dasharray="14 8"/>
      <line x1="64" y1="36" x2="64" y2="78" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round"/>
      <polyline points="44,62 64,82 84,62" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="42" y1="94" x2="86" y2="94" stroke="#E9D5FF" stroke-width="7" stroke-linecap="round"/>
    `,
  },

  // 19. KDE Connect — Linked desktop monitor + mobile phone sync bridge
  'kde-connect': {
    bg1: '#0EA5E9',
    bg2: '#0369A1',
    body: `
      <rect x="22" y="32" width="56" height="42" rx="8" fill="none" stroke="#FFFFFF" stroke-width="6"/>
      <line x1="42" y1="84" x2="58" y2="84" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>
      <rect x="68" y="48" width="36" height="52" rx="8" fill="#0369A1" stroke="#FFFFFF" stroke-width="6"/>
      <circle cx="86" cy="90" r="3" fill="#FFFFFF"/>
      <path d="M50 54 L66 54" stroke="#BAE6FD" stroke-width="5" stroke-linecap="round"/>
    `,
  },

  // 20. Obsidian — Iconic multi-faceted purple crystal gem
  obsidian: {
    bg1: '#8B5CF6',
    bg2: '#4C1D95',
    body: `
      <polygon points="68,20 98,52 80,104 44,96 30,58" fill="#FFFFFF"/>
      <polygon points="68,20 98,52 64,62" fill="#DDD6FE"/>
      <polygon points="64,62 98,52 80,104" fill="#C4B5FD"/>
      <polygon points="64,62 80,104 44,96" fill="#A78BFA"/>
      <polygon points="30,58 68,20 64,62" fill="#F5F3FF"/>
    `,
  },

  // 21. Bitwarden — Iconic split security shield
  bitwarden: {
    bg1: '#2563EB',
    bg2: '#175DDC',
    body: `
      <path d="M64 22 L98 34 V64 C98 86 82 100 64 108 C46 100 30 86 30 64 V34 Z" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linejoin="round"/>
      <path d="M64 26 L94 37 V64 C94 83 80 95 64 103 Z" fill="#FFFFFF"/>
    `,
  },

  // 22. Flameshot — Crisp stylized flame glyph
  flameshot: {
    bg1: '#C026D3',
    bg2: '#7E22CE',
    body: `
      <path d="M68 22 C72 40 94 50 92 74 C90 92 78 104 62 104 C44 104 34 90 36 72 C38 56 48 48 52 38 C56 46 58 50 62 46 C64 38 64 30 68 22 Z" fill="#FFFFFF"/>
      <path d="M64 62 C72 70 76 78 74 86 C72 93 66 96 60 96 C54 96 50 91 51 84 C52 76 58 70 64 62 Z" fill="#F0ABFC"/>
    `,
  },

  // 23. GoodLinks — Clean bookmark ribbon + curated star
  goodlinks: {
    bg1: '#38BDF8',
    bg2: '#0284C7',
    body: `
      <path d="M38 24 H90 A8 8 0 0 1 98 32 V102 L64 82 L30 102 V32 A8 8 0 0 1 38 24 Z" fill="#FFFFFF"/>
      <polygon points="64,38 69,50 82,51 72,59 75,72 64,65 53,72 56,59 46,51 59,50" fill="#0284C7"/>
    `,
  },

  // 24. Drafts — Quick-capture notepad + swift lightning corner
  drafts: {
    bg1: '#3B82F6',
    bg2: '#1E40AF',
    body: `
      <rect x="30" y="22" width="68" height="84" rx="10" fill="#FFFFFF"/>
      <line x1="44" y1="44" x2="84" y2="44" stroke="#2563EB" stroke-width="6" stroke-linecap="round"/>
      <line x1="44" y1="62" x2="78" y2="62" stroke="#93C5FD" stroke-width="6" stroke-linecap="round"/>
      <line x1="44" y1="80" x2="66" y2="80" stroke="#93C5FD" stroke-width="6" stroke-linecap="round"/>
      <circle cx="88" cy="88" r="14" fill="#FFC017"/>
      <path d="M88 81 V95 M81 88 H95" stroke="#1E3A8A" stroke-width="4" stroke-linecap="round"/>
    `,
  },

  // 25. 2FAS Auth — Security shield + 2FA ring & key dot
  '2fas-auth': {
    bg1: '#EF4444',
    bg2: '#B91C1C',
    body: `
      <path d="M64 22 L98 35 V64 C98 85 83 99 64 107 C45 99 30 85 30 64 V35 Z" fill="#FFFFFF"/>
      <circle cx="64" cy="58" r="15" fill="none" stroke="#DC2626" stroke-width="7"/>
      <line x1="64" y1="73" x2="64" y2="88" stroke="#DC2626" stroke-width="7" stroke-linecap="round"/>
    `,
  },

  // 26. PowerToys — 4 modular Windows utility tiles
  powertoys: {
    bg1: '#0EA5E9',
    bg2: '#0078D4',
    body: `
      <rect x="26" y="26" width="34" height="34" rx="8" fill="#FFFFFF"/>
      <rect x="68" y="26" width="34" height="34" rx="8" fill="#BAE6FD"/>
      <rect x="26" y="68" width="34" height="34" rx="8" fill="#7DD3FC"/>
      <rect x="68" y="68" width="34" height="34" rx="8" fill="#FFFFFF"/>
      <circle cx="85" cy="85" r="7" fill="#0078D4"/>
    `,
  },

  // 27. ShareX — Interlocking capture & upload nodes
  sharex: {
    bg1: '#2563EB',
    bg2: '#1E3A8A',
    body: `
      <circle cx="42" cy="64" r="12" fill="#FFFFFF"/>
      <circle cx="86" cy="40" r="12" fill="#FFFFFF"/>
      <circle cx="86" cy="88" r="12" fill="#93C5FD"/>
      <line x1="52" y1="58" x2="76" y2="46" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>
      <line x1="52" y1="70" x2="76" y2="82" stroke="#93C5FD" stroke-width="7" stroke-linecap="round"/>
    `,
  },

  // 28. Listary — Command palette launcher bar + double-Ctrl spark
  listary: {
    bg1: '#F97316',
    bg2: '#C2410C',
    body: `
      <rect x="22" y="42" width="84" height="44" rx="22" fill="#FFFFFF"/>
      <circle cx="46" cy="64" r="10" fill="none" stroke="#EA580C" stroke-width="5"/>
      <line x1="53" y1="71" x2="60" y2="78" stroke="#EA580C" stroke-width="5" stroke-linecap="round"/>
      <line x1="68" y1="64" x2="90" y2="64" stroke="#FDBA74" stroke-width="6" stroke-linecap="round"/>
    `,
  },

  // 29. BCUninstaller — Crisp uninstall trash/sweep shield
  bcuninstaller: {
    bg1: '#64748B',
    bg2: '#334155',
    body: `
      <path d="M34 42 H94" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>
      <path d="M52 32 H76" stroke="#CBD5E1" stroke-width="7" stroke-linecap="round"/>
      <path d="M40 46 L46 96 H82 L88 46 Z" fill="#FFFFFF"/>
      <line x1="56" y1="58" x2="58" y2="84" stroke="#475569" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="72" y1="58" x2="70" y2="84" stroke="#475569" stroke-width="5.5" stroke-linecap="round"/>
    `,
  },

  // 30. Bob Translate — OCR scan frame + speech bubble translate
  'bob-translate': {
    bg1: '#38BDF8',
    bg2: '#0284C7',
    body: `
      <path d="M28 32 H96 A10 10 0 0 1 106 42 V76 A10 10 0 0 1 96 86 H56 L36 102 V86 H28 A10 10 0 0 1 18 76 V42 A10 10 0 0 1 28 32 Z" fill="#FFFFFF"/>
      <text x="62" y="70" text-anchor="middle" fill="#0284C7" font-family="sans-serif" font-size="30" font-weight="800">译</text>
    `,
  },

  // 31. Maccy — Minimalist macOS clipboard stack
  maccy: {
    bg1: '#475569',
    bg2: '#1E293B',
    body: `
      <rect x="30" y="30" width="68" height="76" rx="12" fill="#FFFFFF"/>
      <rect x="46" y="20" width="36" height="18" rx="6" fill="#CBD5E1"/>
      <line x1="46" y1="56" x2="82" y2="56" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
      <line x1="46" y1="72" x2="78" y2="72" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>
      <line x1="46" y1="88" x2="68" y2="88" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>
    `,
  },

  // 32. Stats macOS — Live menu-bar telemetry chart bars
  'stats-macos': {
    bg1: '#10B981',
    bg2: '#065F46',
    body: `
      <rect x="28" y="68" width="14" height="30" rx="5" fill="#A7F3D0"/>
      <rect x="49" y="50" width="14" height="48" rx="5" fill="#FFFFFF"/>
      <rect x="70" y="36" width="14" height="62" rx="5" fill="#FFFFFF"/>
      <rect x="91" y="56" width="14" height="42" rx="5" fill="#6EE7B7"/>
      <polyline points="35,54 56,38 77,26 98,42" fill="none" stroke="#FEF08A" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    `,
  },

  // 33. Obtainium — Direct package cube + update refresh arrow
  obtainium: {
    bg1: '#7C3AED',
    bg2: '#4C1D95',
    body: `
      <polygon points="64,24 98,44 64,64 30,44" fill="#FFFFFF"/>
      <polygon points="30,44 64,64 64,102 30,82" fill="#DDD6FE"/>
      <polygon points="98,44 64,64 64,102 98,82" fill="#C4B5FD"/>
      <circle cx="88" cy="88" r="15" fill="#10B981" stroke="#FFFFFF" stroke-width="4"/>
      <path d="M88 81 V95 M82 88 L88 94 L94 88" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    `,
  },

  // 34. Breezy Weather — Crisp sun disc + breezy cloud
  'breezy-weather': {
    bg1: '#38BDF8',
    bg2: '#0284C7',
    body: `
      <circle cx="80" cy="46" r="18" fill="#FDE047"/>
      <path d="M34 90 H86 A16 16 0 0 0 88 58 A22 22 0 0 0 46 54 A18 18 0 0 0 34 90 Z" fill="#FFFFFF"/>
      <line x1="34" y1="100" x2="74" y2="100" stroke="#BAE6FD" stroke-width="5" stroke-linecap="round"/>
    `,
  },

  // 35. Cherry Studio — Dual bright cherries + AI sparkle stem
  'cherry-studio': {
    bg1: '#F43F5E',
    bg2: '#BE123C',
    body: `
      <path d="M48 64 C52 40 66 28 84 26" fill="none" stroke="#FFE4E6" stroke-width="6" stroke-linecap="round"/>
      <path d="M80 70 C78 46 72 34 84 26" fill="none" stroke="#FFE4E6" stroke-width="6" stroke-linecap="round"/>
      <circle cx="46" cy="78" r="18" fill="#FFFFFF"/>
      <circle cx="80" cy="84" r="17" fill="#FFE4E6"/>
      <path d="M90 22 L92.5 28.5 L99 31 L92.5 33.5 L90 40 L87.5 33.5 L81 31 L87.5 28.5 Z" fill="#FDE047"/>
    `,
  },

  // 36. Ollama — Minimalist geometric llama silhouette head
  ollama: {
    bg1: '#27272A',
    bg2: '#09090B',
    body: `
      <path d="M44 30 C44 22 52 22 54 32 L56 46 H72 L74 32 C76 22 84 22 84 30 L86 58 C92 64 94 74 90 86 C86 96 76 102 64 102 C52 102 42 96 38 86 C34 74 36 64 42 58 Z" fill="#FFFFFF"/>
      <circle cx="53" cy="68" r="4.5" fill="#18181B"/>
      <circle cx="75" cy="68" r="4.5" fill="#18181B"/>
      <path d="M58 82 Q64 88 70 82" fill="none" stroke="#18181B" stroke-width="4.5" stroke-linecap="round"/>
    `,
  },

  // 37. LM Studio — Hex neural workstation cube + pulse dot
  'lm-studio': {
    bg1: '#6366F1',
    bg2: '#312E81',
    body: `
      <polygon points="64,20 100,40 100,88 64,108 28,88 28,40" fill="none" stroke="#FFFFFF" stroke-width="6.5" stroke-linejoin="round"/>
      <circle cx="64" cy="64" r="14" fill="#FFFFFF"/>
      <line x1="64" y1="20" x2="64" y2="50" stroke="#C7D2FE" stroke-width="5"/>
      <line x1="100" y1="88" x2="76" y2="72" stroke="#C7D2FE" stroke-width="5"/>
      <line x1="28" y1="88" x2="52" y2="72" stroke="#C7D2FE" stroke-width="5"/>
    `,
  },

  // 38. ChatWise — Crisp speech bubble + swift four-point star
  chatwise: {
    bg1: '#334155',
    bg2: '#0F172A',
    body: `
      <path d="M26 36 A14 14 0 0 1 40 22 H88 A14 14 0 0 1 102 36 V74 A14 14 0 0 1 88 88 H54 L34 104 V88 A14 14 0 0 1 26 74 Z" fill="#FFFFFF"/>
      <path d="M64 36 L69 50 L83 55 L69 60 L64 74 L59 60 L45 55 L59 50 Z" fill="#0F172A"/>
    `,
  },

  // 39. Open WebUI — Concentric open web portal ring
  'open-webui': {
    bg1: '#3B82F6',
    bg2: '#1D4ED8',
    body: `
      <circle cx="64" cy="64" r="36" fill="none" stroke="#FFFFFF" stroke-width="8"/>
      <ellipse cx="64" cy="64" rx="18" ry="36" fill="none" stroke="#BFDBFE" stroke-width="5"/>
      <line x1="28" y1="64" x2="100" y2="64" stroke="#BFDBFE" stroke-width="5"/>
      <circle cx="64" cy="64" r="9" fill="#FFFFFF"/>
    `,
  },

  // 40. Pot — Warm pot / vessel + translate spark
  'pot-app': {
    bg1: '#F59E0B',
    bg2: '#B45309',
    body: `
      <rect x="26" y="42" width="76" height="56" rx="18" fill="#FFFFFF"/>
      <rect x="38" y="30" width="52" height="10" rx="5" fill="#FEF3C7"/>
      <text x="64" y="80" text-anchor="middle" fill="#B45309" font-family="sans-serif" font-size="30" font-weight="800">Aa</text>
    `,
  },

  // 41. Buzz Whisper — Audio waveform bars + subtitle bar
  'buzz-whisper': {
    bg1: '#0EA5E9',
    bg2: '#0369A1',
    body: `
      <rect x="28" y="52" width="10" height="28" rx="5" fill="#BAE6FD"/>
      <rect x="46" y="34" width="10" height="52" rx="5" fill="#FFFFFF"/>
      <rect x="64" y="24" width="10" height="68" rx="5" fill="#FFFFFF"/>
      <rect x="82" y="40" width="10" height="44" rx="5" fill="#BAE6FD"/>
      <rect x="32" y="96" width="64" height="8" rx="4" fill="#FDE047"/>
    `,
  },

  // 42. Upscayl — Expanding pixel grid + upward resolution arrow
  upscayl: {
    bg1: '#A855F7',
    bg2: '#6B21A8',
    body: `
      <rect x="26" y="66" width="32" height="32" rx="8" fill="#E9D5FF" fill-opacity="0.7"/>
      <rect x="50" y="30" width="52" height="52" rx="12" fill="#FFFFFF"/>
      <path d="M66 64 L84 46 M84 46 H70 M84 46 V60" fill="none" stroke="#6B21A8" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
    `,
  },

  // 43. Page Assist — Browser sidebar split + AI spark
  'page-assist': {
    bg1: '#6366F1',
    bg2: '#4338CA',
    body: `
      <rect x="22" y="28" width="84" height="72" rx="12" fill="none" stroke="#FFFFFF" stroke-width="6.5"/>
      <rect x="68" y="36" width="30" height="56" rx="6" fill="#FFFFFF"/>
      <line x1="34" y1="48" x2="58" y2="48" stroke="#C7D2FE" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="34" y1="64" x2="54" y2="64" stroke="#C7D2FE" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M83 52 L85.5 58.5 L92 61 L85.5 63.5 L83 70 L80.5 63.5 L74 61 L80.5 58.5 Z" fill="#4338CA"/>
    `,
  },

  // 44. Zed Editor — Bold geometric Z lightning frame
  'zed-editor': {
    bg1: '#0284C7',
    bg2: '#0F172A',
    body: `
      <rect x="24" y="24" width="80" height="80" rx="14" fill="none" stroke="#7DD3FC" stroke-width="5.5"/>
      <path d="M40 44 H88 L40 84 H88" fill="none" stroke="#FFFFFF" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
    `,
  },

  // 45. uBlock Origin — Iconic crimson shield + crisp uB monogram
  'ublock-origin': {
    bg1: '#B91C1C',
    bg2: '#7F1D1D',
    body: `
      <path d="M64 20 L100 33 V64 C100 86 84 100 64 108 C44 100 28 86 28 64 V33 Z" fill="#FFFFFF"/>
      <text x="64" y="75" text-anchor="middle" fill="#991B1B" font-family="sans-serif" font-size="32" font-weight="900">uB</text>
    `,
  },

  // 46. Violentmonkey — Stylized monkey script brackets
  violentmonkey: {
    bg1: '#8B5CF6',
    bg2: '#5B21B6',
    body: `
      <circle cx="64" cy="64" r="36" fill="#FFFFFF"/>
      <circle cx="28" cy="58" r="11" fill="#DDD6FE"/>
      <circle cx="100" cy="58" r="11" fill="#DDD6FE"/>
      <path d="M46 58 L54 66 L46 74 M82 58 L74 66 L82 74" fill="none" stroke="#5B21B6" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="60" y1="78" x2="68" y2="54" stroke="#7C3AED" stroke-width="5.5" stroke-linecap="round"/>
    `,
  },

  // 47. SingleFile — Single self-contained folded HTML document
  singlefile: {
    bg1: '#14B8A6',
    bg2: '#0F766E',
    body: `
      <path d="M34 22 H74 L94 42 V106 H34 Z" fill="#FFFFFF"/>
      <polygon points="74,22 94,42 74,42" fill="#99F6E4"/>
      <line x1="46" y1="58" x2="82" y2="58" stroke="#0F766E" stroke-width="6" stroke-linecap="round"/>
      <line x1="46" y1="74" x2="82" y2="74" stroke="#5EEAD4" stroke-width="6" stroke-linecap="round"/>
      <line x1="46" y1="90" x2="68" y2="90" stroke="#5EEAD4" stroke-width="6" stroke-linecap="round"/>
    `,
  },

  // 48. Dark Reader — Crescent moon + reading eyeglasses
  'dark-reader': {
    bg1: '#1E293B',
    bg2: '#020617',
    body: `
      <path d="M78 28 A34 34 0 1 0 98 82 A26 26 0 1 1 78 28 Z" fill="#F8FAFC"/>
      <circle cx="82" cy="44" r="5" fill="#FDE047"/>
      <circle cx="94" cy="58" r="3.5" fill="#93C5FD"/>
    `,
  },

  // 49. Vimium C — Tactile keycap + golden link hint badge
  'vimium-c': {
    bg1: '#22C55E',
    bg2: '#15803D',
    body: `
      <rect x="26" y="28" width="76" height="72" rx="14" fill="#FFFFFF"/>
      <rect x="34" y="34" width="60" height="54" rx="9" fill="#F0FDF4" stroke="#BBF7D0" stroke-width="3"/>
      <text x="64" y="72" text-anchor="middle" fill="#15803D" font-family="monospace" font-size="34" font-weight="800">F</text>
      <circle cx="92" cy="34" r="10" fill="#FACC15"/>
    `,
  },

  // 50. SponsorBlock — Fast-forward skip shield
  sponsorblock: {
    bg1: '#EF4444',
    bg2: '#991B1B',
    body: `
      <path d="M64 20 L98 34 V64 C98 85 83 99 64 107 C45 99 30 85 30 64 V34 Z" fill="#FFFFFF"/>
      <polygon points="44,50 64,64 44,78" fill="#DC2626"/>
      <polygon points="65,50 85,64 65,78" fill="#DC2626"/>
    `,
  },

  // 51. ClearURLs — Clean unbroken link + sparkle sweep
  clearurls: {
    bg1: '#0EA5E9',
    bg2: '#0369A1',
    body: `
      <rect x="26" y="50" width="42" height="28" rx="14" fill="none" stroke="#FFFFFF" stroke-width="7.5"/>
      <rect x="60" y="50" width="42" height="28" rx="14" fill="none" stroke="#BAE6FD" stroke-width="7.5"/>
      <path d="M88 24 L91 31 L98 34 L91 37 L88 44 L85 37 L78 34 L85 31 Z" fill="#FEF08A"/>
    `,
  },

  // 52. Saladict — Fresh dictionary book + leaf highlight
  saladict: {
    bg1: '#16A34A',
    bg2: '#166534',
    body: `
      <rect x="28" y="24" width="72" height="80" rx="12" fill="#FFFFFF"/>
      <rect x="28" y="24" width="16" height="80" rx="6" fill="#BBF7D0"/>
      <text x="72" y="74" text-anchor="middle" fill="#166534" font-family="Georgia,serif" font-size="36" font-weight="700">A</text>
    `,
  },

  // 53. RSSHub Radar — Concentric orange RSS radar waves
  'rsshub-radar': {
    bg1: '#F97316',
    bg2: '#C2410C',
    body: `
      <circle cx="38" cy="90" r="11" fill="#FFFFFF"/>
      <path d="M34 58 A36 36 0 0 1 70 94" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round"/>
      <path d="M34 32 A62 62 0 0 1 96 94" fill="none" stroke="#FED7AA" stroke-width="9" stroke-linecap="round"/>
    `,
  },

  // 54. Refined GitHub — Precision git branch node + gold star
  'refined-github': {
    bg1: '#27272A',
    bg2: '#09090B',
    body: `
      <circle cx="44" cy="36" r="10" fill="none" stroke="#FFFFFF" stroke-width="6.5"/>
      <circle cx="44" cy="92" r="10" fill="none" stroke="#FFFFFF" stroke-width="6.5"/>
      <circle cx="84" cy="48" r="10" fill="none" stroke="#93C5FD" stroke-width="6.5"/>
      <line x1="44" y1="46" x2="44" y2="82" stroke="#FFFFFF" stroke-width="6.5"/>
      <path d="M84 58 C84 74 44 72 44 82" fill="none" stroke="#93C5FD" stroke-width="6.5"/>
      <path d="M86 78 L88.8 84.2 L95 87 L88.8 89.8 L86 96 L83.2 89.8 L77 87 L83.2 84.2 Z" fill="#FFC017"/>
    `,
  },
};

function escapeXml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function buildOgCardSvg({ title, subtitle, domain, pills }) {
  const pillEls = pills
    .map((label, idx) => {
      const x = 96 + idx * 176;
      return `
        <rect x="${x}" y="476" width="160" height="44" rx="22" fill="#F2F2F2"/>
        <text x="${x + 80}" y="504" text-anchor="middle" fill="#242424" font-family="DejaVu Sans, Arial, sans-serif" font-size="18" font-weight="600">${escapeXml(label)}</text>
      `;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <rect width="1200" height="630" fill="#FFFFFF"/>
  <rect x="44" y="44" width="1112" height="542" rx="16" fill="#FFFFFF" stroke="#F2F2F2" stroke-width="3"/>
  <rect x="96" y="96" width="84" height="84" rx="20" fill="#242424"/>
  <path d="M118 140 L132 154 L158 124" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M160 110 L162.5 116 L168.5 118.5 L162.5 121 L160 127 L157.5 121 L151.5 118.5 L157.5 116 Z" fill="#FFC017"/>
  <text x="204" y="138" fill="#242424" font-family="Georgia, DejaVu Serif, serif" font-size="38" font-weight="700">${escapeXml(title)}</text>
  <text x="204" y="172" fill="#6B6B6B" font-family="DejaVu Sans, Arial, sans-serif" font-size="22">${escapeXml(domain)}</text>
  <line x1="96" y1="224" x2="1104" y2="224" stroke="#F2F2F2" stroke-width="2"/>
  <text x="96" y="314" fill="#242424" font-family="Georgia, DejaVu Serif, serif" font-size="52" font-weight="700">${escapeXml(subtitle[0])}</text>
  <text x="96" y="384" fill="#6B6B6B" font-family="DejaVu Sans, Arial, sans-serif" font-size="28">${escapeXml(subtitle[1])}</text>
  ${pillEls}
</svg>`;
}

async function main() {
  const sharp = loadSharp();

  fs.mkdirSync(publicDir, { recursive: true });
  fs.mkdirSync(appIconsDir, { recursive: true });

  // 1. Write Brand SVG Favicon
  fs.writeFileSync(path.join(publicDir, 'favicon.svg'), BRAND_FAVICON_SVG, 'utf8');

  const svgBuf = Buffer.from(BRAND_FAVICON_SVG, 'utf8');

  // 2. Render PNG Favicon & PWA Icons via sharp
  const png16 = await sharp(svgBuf, { density: 300 }).resize(16, 16).png().toBuffer();
  const png32 = await sharp(svgBuf, { density: 300 }).resize(32, 32).png().toBuffer();
  const png180 = await sharp(svgBuf, { density: 300 }).resize(180, 180).png().toBuffer();
  const png192 = await sharp(svgBuf, { density: 300 }).resize(192, 192).png().toBuffer();
  const png512 = await sharp(svgBuf, { density: 300 }).resize(512, 512).png().toBuffer();

  fs.writeFileSync(path.join(publicDir, 'favicon-16x16.png'), png16);
  fs.writeFileSync(path.join(publicDir, 'favicon-32x32.png'), png32);
  fs.writeFileSync(path.join(publicDir, 'apple-touch-icon.png'), png180);
  fs.writeFileSync(path.join(publicDir, 'icon-192.png'), png192);
  fs.writeFileSync(path.join(publicDir, 'icon-512.png'), png512);

  // 3. Build multi-frame binary favicon.ico (16x16 + 32x32)
  const icoBuffer = buildIcoFromPngFrames([
    { size: 16, buffer: png16 },
    { size: 32, buffer: png32 },
  ]);
  fs.writeFileSync(path.join(publicDir, 'favicon.ico'), icoBuffer);

  // 4. Write all bespoke vector App Icons
  const slugs = Object.keys(APP_ICON_SPECS);
  for (const slug of slugs) {
    const svg = squircleIcon(APP_ICON_SPECS[slug]);
    fs.writeFileSync(path.join(appIconsDir, `${slug}.svg`), svg, 'utf8');
  }

  // 5. Render 1200x630 Branded Open Graph PNG Cards (CN + Global)
  const ogCnSvg = buildOgCardSvg({
    title: 'APPCPJ · App Picks CN',
    domain: 'appcpj.com',
    subtitle: [
      'Free, Open-Source & Ad-Free Software',
      'AI Tools · Browser Extensions · Cross-OS Lab Reviews',
    ],
    pills: ['AI Tools', 'Extensions', 'Open Source', 'Install Pack'],
  });
  const ogGlobalSvg = buildOgCardSvg({
    title: 'App Picks Editorial',
    domain: 'app-picks.dev',
    subtitle: [
      'Independent Open-Source Software Reviews',
      'AI Tools · Browser Extensions · Verified Specs & CLI',
    ],
    pills: ['AI Tools', 'Extensions', 'Open Source', 'Install Pack'],
  });
  const ogCnPng = await sharp(Buffer.from(ogCnSvg, 'utf8')).resize(1200, 630).png().toBuffer();
  const ogGlobalPng = await sharp(Buffer.from(ogGlobalSvg, 'utf8')).resize(1200, 630).png().toBuffer();
  fs.writeFileSync(path.join(publicDir, 'og-default.png'), ogCnPng);
  fs.writeFileSync(path.join(publicDir, 'og-global.png'), ogGlobalPng);

  console.log(
    `[generate-icons] Generated site favicon suite + 1200x630 OG cards + ${slugs.length} bespoke app icons in apps/web/public/`,
  );
}

main().catch((err) => {
  console.error('[generate-icons] Failed:', err);
  process.exit(1);
});
