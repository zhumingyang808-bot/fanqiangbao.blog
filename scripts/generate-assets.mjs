import sharp from 'sharp';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

mkdirSync('public/icons', { recursive: true });
mkdirSync('public/images', { recursive: true });

// 1. apple-touch-icon.png & favicon.ico from logo-mark.svg
const logoMarkSvg = readFileSync('public/icons/logo-mark.svg');
await sharp(logoMarkSvg).resize(180, 180).png().toFile('public/icons/apple-touch-icon.png');

const png32 = await sharp(logoMarkSvg).resize(32, 32).png().toBuffer();
// Minimal ICO container wrapping 32x32 PNG
const icoHeader = Buffer.alloc(6);
icoHeader.writeUInt16LE(0, 0);
icoHeader.writeUInt16LE(1, 2); // 1 = ICO
icoHeader.writeUInt16LE(1, 4); // 1 image
const icoDir = Buffer.alloc(16);
icoDir.writeUInt8(32, 0); // width
icoDir.writeUInt8(32, 1); // height
icoDir.writeUInt8(0, 2);  // palette
icoDir.writeUInt8(0, 3);  // reserved
icoDir.writeUInt16LE(1, 4); // planes
icoDir.writeUInt16LE(32, 6); // bpp
icoDir.writeUInt32LE(png32.length, 8);
icoDir.writeUInt32LE(22, 12); // offset
writeFileSync('public/icons/favicon.ico', Buffer.concat([icoHeader, icoDir, png32]));

// 2. OG Images (1200x630)
const ogHomeSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FAF7F0"/>
      <stop offset="100%" stop-color="#EFE7D8"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="44" y="44" width="1112" height="542" rx="20" fill="none" stroke="#BD955B" stroke-width="2" stroke-opacity="0.45"/>
  <path d="M120 440 Q420 260 760 360 T1080 210" fill="none" stroke="#BD955B" stroke-width="2.5" stroke-dasharray="8 8" stroke-opacity="0.6"/>
  <circle cx="960" cy="315" r="140" fill="#073F3B" fill-opacity="0.06" stroke="#BD955B" stroke-width="1.5"/>
  <rect x="92" y="110" width="210" height="36" rx="18" fill="#073F3B"/>
  <text x="197" y="134" text-anchor="middle" fill="#FAF7F0" font-family="'PingFang SC','Microsoft YaHei',sans-serif" font-size="16" font-weight="600">2026–2027 年度指南</text>
  <text x="92" y="235" fill="#073F3B" font-family="'Noto Serif SC','PingFang SC','Microsoft YaHei',serif" font-size="62" font-weight="700">翻墙宝｜环球宝匣</text>
  <text x="92" y="310" fill="#465653" font-family="'PingFang SC','Microsoft YaHei',sans-serif" font-size="28">翻墙软件选购 · 机场推荐 · 套餐费用对比 · 客户端指南</text>
  <text x="92" y="510" fill="#BD955B" font-family="'PingFang SC','Microsoft YaHei',sans-serif" font-size="24" font-weight="600">一宝在手，探索世界 · https://fanqiangbao.blog</text>
</svg>`;

const ogDefaultSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#073F3B"/>
  <rect x="40" y="40" width="1120" height="550" rx="18" fill="none" stroke="#BD955B" stroke-width="2" stroke-opacity="0.5"/>
  <text x="100" y="250" fill="#FAF7F0" font-family="'Noto Serif SC','PingFang SC','Microsoft YaHei',serif" font-size="64" font-weight="700">翻墙宝</text>
  <text x="100" y="330" fill="#DCC39A" font-family="'PingFang SC','Microsoft YaHei',sans-serif" font-size="30">一宝在手，探索世界 · 翻墙软件与机场选购指南</text>
  <text x="100" y="510" fill="#BD955B" font-family="'PingFang SC','Microsoft YaHei',sans-serif" font-size="22">https://fanqiangbao.blog</text>
</svg>`;

await sharp(Buffer.from(ogHomeSvg)).webp({ quality: 90 }).toFile('public/images/og-home.webp');
await sharp(Buffer.from(ogDefaultSvg)).webp({ quality: 90 }).toFile('public/images/og-default.webp');

// 3. Hero image: prefer original uploaded PNG if present
const candidateOriginalPaths = [
  '世界地图旅行箱与指南针.png',
  'assets/世界地图旅行箱与指南针.png',
  'src/assets/世界地图旅行箱与指南针.png',
  'public/images/世界地图旅行箱与指南针.png',
];
const foundOriginal = candidateOriginalPaths.find((p) => existsSync(p));

if (foundOriginal) {
  console.log('Found original Hero image:', foundOriginal);
  const meta = await sharp(foundOriginal).metadata();
  const targetW = Math.min(meta.width ?? 1600, 1920);
  await sharp(foundOriginal)
    .resize({ width: targetW, withoutEnlargement: true })
    .webp({ quality: 88 })
    .toFile('public/images/hero-treasure-desktop.webp');
  await sharp(foundOriginal)
    .resize({ width: 960, withoutEnlargement: true })
    .webp({ quality: 86 })
    .toFile('public/images/hero-treasure-mobile.webp');
} else {
  console.log('Original PNG not found in workspace; generating temporary vector Hero WebP awaiting original PNG.');
  const heroDesktopSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">
    <defs>
      <radialGradient id="glow" cx="72%" cy="48%" r="45%">
        <stop offset="0%" stop-color="#F2E7D3"/>
        <stop offset="65%" stop-color="#FAF7F0"/>
        <stop offset="100%" stop-color="#FAF7F0"/>
      </radialGradient>
      <linearGradient id="boxBody" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0B524D"/>
        <stop offset="100%" stop-color="#042E2D"/>
      </linearGradient>
      <linearGradient id="goldTrim" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#DCC39A"/>
        <stop offset="50%" stop-color="#BD955B"/>
        <stop offset="100%" stop-color="#9E7740"/>
      </linearGradient>
    </defs>
    <rect width="1600" height="900" fill="url(#glow)"/>
    <!-- 低饱和世界地图经纬线与大陆轮廓示意 -->
    <g stroke="#BD955B" stroke-opacity="0.16" fill="none">
      <ellipse cx="1120" cy="440" rx="430" ry="270" stroke-width="1.2"/>
      <ellipse cx="1120" cy="440" rx="280" ry="270" stroke-width="1"/>
      <line x1="690" y1="440" x2="1550" y2="440" stroke-width="1"/>
      <path d="M740 310 Q1120 260 1500 310" stroke-width="1"/>
      <path d="M740 570 Q1120 620 1500 570" stroke-width="1"/>
    </g>
    <!-- 金色航线 -->
    <path d="M620 610 Q890 250 1160 350 T1460 220" fill="none" stroke="#BD955B" stroke-width="2.5" stroke-dasharray="8 7" stroke-opacity="0.72"/>
    <circle cx="1160" cy="350" r="5" fill="#BD955B"/>
    <circle cx="1460" cy="220" r="6" fill="#073F3B" stroke="#BD955B" stroke-width="2"/>
    <!-- 投影 -->
    <ellipse cx="1135" cy="695" rx="255" ry="38" fill="#042E2D" fill-opacity="0.14"/>
    <!-- 环球宝匣立体箱盖（打开状态） -->
    <path d="M905 335 L975 190 L1325 190 L1395 335 Z" fill="#063936" stroke="url(#goldTrim)" stroke-width="4" stroke-linejoin="round"/>
    <path d="M935 322 L990 212 L1310 212 L1365 322 Z" fill="#EADCC8" fill-opacity="0.22" stroke="#DCC39A" stroke-width="1.5"/>
    <!-- 内部金色旅行票券与指南针 -->
    <rect x="975" y="255" width="170" height="92" rx="8" transform="rotate(-8 975 255)" fill="#FAF7F0" stroke="#BD955B" stroke-width="2"/>
    <rect x="1150" y="245" width="150" height="86" rx="8" transform="rotate(6 1150 245)" fill="#F5EFE5" stroke="#BD955B" stroke-width="2"/>
    <!-- 宝匣箱体 -->
    <rect x="895" y="335" width="510" height="325" rx="18" fill="url(#boxBody)" stroke="url(#goldTrim)" stroke-width="5"/>
    <rect x="915" y="355" width="470" height="285" rx="12" fill="none" stroke="#DCC39A" stroke-opacity="0.35" stroke-width="1.5"/>
    <line x1="895" y1="430" x2="1405" y2="430" stroke="url(#goldTrim)" stroke-width="4"/>
    <!-- 金属锁扣 -->
    <rect x="1122" y="405" width="56" height="52" rx="8" fill="url(#goldTrim)" stroke="#042E2D" stroke-width="2"/>
    <circle cx="1150" cy="431" r="8" fill="#042E2D"/>
    <!-- 右下黄铜指南针 -->
    <g transform="translate(865, 625)">
      <circle cx="0" cy="0" r="68" fill="#DCC39A" stroke="#9E7740" stroke-width="4"/>
      <circle cx="0" cy="0" r="54" fill="#FAF7F0" stroke="#BD955B" stroke-width="2"/>
      <path d="M0 -42 L11 -11 L42 0 L11 11 L0 42 L-11 11 L-42 0 L-11 -11 Z" fill="#073F3B"/>
      <path d="M0 -42 L11 -11 L0 0 Z" fill="#BD955B"/>
      <circle cx="0" cy="0" r="6" fill="#BD955B"/>
    </g>
  </svg>`;

  const heroMobileSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="620" viewBox="0 0 900 620">
    <rect width="900" height="620" fill="#FAF7F0"/>
    <ellipse cx="450" cy="310" rx="340" ry="210" fill="none" stroke="#BD955B" stroke-opacity="0.22" stroke-width="1.5"/>
    <path d="M90 430 Q340 160 580 240 T820 140" fill="none" stroke="#BD955B" stroke-width="2.5" stroke-dasharray="7 6" stroke-opacity="0.7"/>
    <ellipse cx="465" cy="540" rx="220" ry="30" fill="#042E2D" fill-opacity="0.14"/>
    <path d="M255 215 L315 100 L615 100 L675 215 Z" fill="#063936" stroke="#BD955B" stroke-width="4" stroke-linejoin="round"/>
    <rect x="245" y="215" width="440" height="285" rx="16" fill="#073F3B" stroke="#BD955B" stroke-width="5"/>
    <line x1="245" y1="295" x2="685" y2="295" stroke="#BD955B" stroke-width="4"/>
    <rect x="440" y="272" width="50" height="46" rx="7" fill="#DCC39A" stroke="#042E2D" stroke-width="2"/>
    <circle cx="220" cy="485" r="56" fill="#DCC39A" stroke="#9E7740" stroke-width="4"/>
    <circle cx="220" cy="485" r="44" fill="#FAF7F0" stroke="#BD955B" stroke-width="2"/>
    <path d="M220 450 L229 476 L255 485 L229 494 L220 520 L211 494 L185 485 L211 476 Z" fill="#073F3B"/>
  </svg>`;

  await sharp(Buffer.from(heroDesktopSvg)).webp({ quality: 90 }).toFile('public/images/hero-treasure-desktop.webp');
  await sharp(Buffer.from(heroMobileSvg)).webp({ quality: 88 }).toFile('public/images/hero-treasure-mobile.webp');
}

console.log('Generated all icons and images successfully.');
