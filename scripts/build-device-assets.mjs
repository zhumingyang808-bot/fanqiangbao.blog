import sharp from 'sharp';
import path from 'node:path';

const brain = 'C:/Users/Lenovo/.gemini/antigravity/brain/6c0c7af0-f83f-46f1-aa0c-569b10156e92';

async function run() {
  const jobs = [
    ['device_windows_1797326180577.jpg', 'public/images/device-windows.webp'],
    ['device_macos_1797326217888.jpg', 'public/images/device-macos.webp'],
    ['device_iphone_1797326097352.jpg', 'public/images/device-iphone.webp'],
  ];

  for (const [src, dst] of jobs) {
    await sharp(path.join(brain, src))
      .resize(720, 540, { fit: 'contain', background: '#FAF7F0' })
      .webp({ quality: 90 })
      .toFile(dst);
    const meta = await sharp(dst).metadata();
    console.log(`${dst}: ${meta.width}x${meta.height} (${meta.size} bytes)`);
  }

  const androidSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="540" viewBox="0 0 720 540">
    <defs>
      <radialGradient id="bg" cx="50%" cy="48%" r="60%">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="100%" stop-color="#FAF7F0"/>
      </radialGradient>
      <radialGradient id="shadow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#042E2D" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#042E2D" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#D8DDD9"/>
        <stop offset="45%" stop-color="#9BA6A1"/>
        <stop offset="100%" stop-color="#6A7570"/>
      </linearGradient>
      <linearGradient id="oled" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#042E2D"/>
        <stop offset="55%" stop-color="#073F3B"/>
        <stop offset="100%" stop-color="#0B544E"/>
      </linearGradient>
      <linearGradient id="silk" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0%" stop-color="#BD955B" stop-opacity="0.15"/>
        <stop offset="50%" stop-color="#DCC39A" stop-opacity="0.65"/>
        <stop offset="100%" stop-color="#BD955B" stop-opacity="0.2"/>
      </linearGradient>
    </defs>
    <rect width="720" height="540" fill="url(#bg)"/>
    <ellipse cx="360" cy="468" rx="128" ry="18" fill="url(#shadow)"/>
    <rect x="262" y="64" width="196" height="398" rx="26" fill="url(#metal)" stroke="#5B6662" stroke-width="2"/>
    <rect x="267" y="69" width="186" height="388" rx="22" fill="#111918"/>
    <rect x="272" y="74" width="176" height="378" rx="18" fill="url(#oled)"/>
    <path d="M272 340 C315 245, 395 275, 448 165 L448 434 C448 444, 440 452, 430 452 L290 452 C280 452, 272 444, 272 434 Z" fill="url(#silk)"/>
    <path d="M272 250 C335 205, 385 310, 448 230" stroke="#DCC39A" stroke-width="2.5" fill="none" stroke-opacity="0.7"/>
    <circle cx="360" cy="90" r="5.5" fill="#0B1010" stroke="#2B3735" stroke-width="1.5"/>
    <rect x="458" y="152" width="3" height="48" rx="1.5" fill="#8C9793"/>
    <rect x="458" y="214" width="3" height="26" rx="1.5" fill="#8C9793"/>
  </svg>`);

  await sharp(androidSvg).webp({ quality: 90 }).toFile('public/images/device-android.webp');
  const aMeta = await sharp('public/images/device-android.webp').metadata();
  console.log(`public/images/device-android.webp: ${aMeta.width}x${aMeta.height} (${aMeta.size} bytes)`);
}

run();
