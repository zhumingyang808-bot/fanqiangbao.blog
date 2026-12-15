import sharp from 'sharp';
import fs from 'node:fs';

const srcPath =
  'C:/Users/Lenovo/.gemini/antigravity/brain/6c0c7af0-f83f-46f1-aa0c-569b10156e92/.user_uploaded/media_1797327397314_de92b1c4.jpg';

async function run() {
  if (!fs.existsSync(srcPath)) {
    throw new Error(`Missing source Hero image: ${srcPath}`);
  }
  const meta = await sharp(srcPath).metadata();
  console.log(`Source: ${meta.width}x${meta.height} (${meta.format}, ${fs.statSync(srcPath).size} bytes)`);

  // Desktop: native 1024x409 without upscaling, high-quality WebP
  const desktopOut = 'public/images/hero-treasure-real-desktop.webp';
  await sharp(srcPath).webp({ quality: 90 }).toFile(desktopOut);
  const dMeta = await sharp(desktopOut).metadata();
  console.log(`Desktop: ${desktopOut} -> ${dMeta.width}x${dMeta.height} (${fs.statSync(desktopOut).size} bytes)`);

  // Mobile: crop right-side treasure box subject cleanly (530x409) preserving lid, compass, cards, and shadow
  const mobileOut = 'public/images/hero-treasure-real-mobile.webp';
  await sharp(srcPath)
    .extract({ left: 494, top: 0, width: 530, height: 409 })
    .webp({ quality: 90 })
    .toFile(mobileOut);
  const mMeta = await sharp(mobileOut).metadata();
  console.log(`Mobile: ${mobileOut} -> ${mMeta.width}x${mMeta.height} (${fs.statSync(mobileOut).size} bytes)`);
}

run();
