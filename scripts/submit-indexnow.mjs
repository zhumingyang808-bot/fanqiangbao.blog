import fs from 'node:fs';

const HOST = 'fanqiangbao.blog';
const KEY = 'b7e4c9a12f684d309e51a8c4d2f76b39';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const sitemapPath = 'dist-prod/sitemap-0.xml';
if (!fs.existsSync(sitemapPath)) {
  console.error('Missing dist-prod/sitemap-0.xml. Run npm run build:prod first.');
  process.exit(1);
}

const xml = fs.readFileSync(sitemapPath, 'utf8');
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

if (urlList.length === 0) {
  console.error('No URLs found in sitemap-0.xml');
  process.exit(1);
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

console.log(`Submitting ${urlList.length} URLs to IndexNow (Bing)...`);
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

console.log(`IndexNow response: HTTP ${res.status} ${res.statusText}`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
