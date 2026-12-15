import { spawnSync } from 'node:child_process';
import { existsSync, rmSync } from 'node:fs';
import path from 'node:path';

const env = {
  ...process.env,
  PUBLIC_INDEXABLE: 'true',
  ASTRO_TELEMETRY_DISABLED: '1',
};

const requiredAssets = [
  'public/images/hero-treasure-real-desktop.webp',
  'public/images/hero-treasure-real-mobile.webp',
  'public/images/device-windows.webp',
  'public/images/device-macos.webp',
  'public/images/device-iphone.webp',
  'public/images/device-android.webp',
];
for (const asset of requiredAssets) {
  if (!existsSync(path.resolve(asset))) {
    console.error(`Missing required production asset: ${asset}`);
    process.exit(1);
  }
}

const distProd = path.resolve('dist-prod');
if (existsSync(distProd)) {
  rmSync(distProd, { recursive: true, force: true });
}

const isWin = process.platform === 'win32';
const astroCmd = isWin ? 'npx.cmd' : 'npx';

const buildRes = spawnSync(astroCmd, ['astro', 'build', '--outDir', 'dist-prod'], {
  stdio: 'inherit',
  env,
  shell: isWin,
});

if (buildRes.status !== 0) {
  process.exit(buildRes.status ?? 1);
}

const pfRes = spawnSync(astroCmd, ['pagefind', '--site', 'dist-prod'], {
  stdio: 'inherit',
  env,
  shell: isWin,
});

process.exit(pfRes.status ?? 1);
