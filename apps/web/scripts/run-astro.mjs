import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const webDir = path.resolve(__dirname, '..');

const args = process.argv.slice(2);
let target = process.env.SITE_TARGET === 'global' ? 'global' : 'cn';
let mode = 'build';

if (args[0] === 'cn' || args[0] === 'global') {
  target = args[0];
  mode = args[1] || 'build';
} else if (args[0]) {
  mode = args[0];
}

const env = {
  ...process.env,
  SITE_TARGET: target,
};

function runBin(binName, binArgs) {
  const isWin = process.platform === 'win32';
  const cmd = isWin ? `${binName}.cmd` : binName;
  const binPath = path.join(webDir, 'node_modules', '.bin', cmd);

  const result = spawnSync(binPath, binArgs, {
    cwd: webDir,
    env,
    stdio: 'inherit',
    shell: isWin,
  });

  if (result.error) {
    console.error(`[run-astro] Failed to start ${binName}:`, result.error);
    process.exit(1);
  }
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

console.log(`[app-picks/web] Running "${mode}" with SITE_TARGET=${target}`);

if (mode === 'dev') {
  runBin('astro', ['dev']);
} else if (mode === 'build') {
  runBin('astro', ['build']);
  const lang = target === 'global' ? 'en' : 'zh';
  console.log(`[app-picks/web] Building Pagefind search index (language=${lang})...`);
  runBin('pagefind', ['--site', 'dist', '--force-language', lang]);
} else {
  runBin('astro', [mode]);
}
