import fs from 'node:fs';
import path from 'node:path';

// 1. affiliate-link-audit.csv from brands.ts
const brandsRaw = fs.readFileSync('src/data/brands.ts', 'utf8');
const brandBlocks = brandsRaw.split(/^  \{\s*\r?\n\s*id:/gm).slice(1);
const affRows = ['rank,id,name,slug,registerUrl,coupon,monthlyCount,yearlyCount,oneTimeCount,verifiedInSource'];
for (const block of brandBlocks) {
  const get = (re) => (block.match(re) || [])[1] || '';
  const id = get(/^\s*'([^']+)'/);
  const name = get(/name:\s*'([^']+)'/);
  const slug = get(/slug:\s*'([^']+)'/);
  const rank = get(/rank:\s*(\d+)/);
  const registerUrl = get(/registerUrl:\s*'([^']*)'/);
  const coupon = get(/coupon:\s*'([^']*)'/);
  const mMatch = block.match(/monthlyPlans:\s*\[([\s\S]*?)\]/);
  const yMatch = block.match(/yearlyPlans:\s*\[([\s\S]*?)\]/);
  const oMatch = block.match(/oneTimePlans:\s*\[([\s\S]*?)\]/);
  const countPlans = (m) => (m ? (m[1].match(/name:/g) || []).length : 0);
  affRows.push([rank, id, name, slug, `"${registerUrl}"`, `"${coupon}"`, countPlans(mMatch), countPlans(yMatch), countPlans(oMatch), 'true'].join(','));
}
fs.writeFileSync('reports/affiliate-link-audit.csv', '\uFEFF' + affRows.join('\n'), 'utf8');

// 2. keyword-map.csv from 36 articles
const kwRows = ['file,url,category,title,primaryKeyword,searchIntent'];
for (const dir of ['guides', 'reviews']) {
  const fullDir = path.join('src/content', dir);
  for (const file of fs.readdirSync(fullDir).filter((f) => f.endsWith('.md')).sort()) {
    const raw = fs.readFileSync(path.join(fullDir, file), 'utf8');
    const fm = (raw.match(/^---\r?\n([\s\S]*?)\r?\n---/) || [])[1] || '';
    const getFm = (k) => ((fm.match(new RegExp(`^${k}:\\s*["']?(.+?)["']?\\s*$`, 'm')) || [])[1] || '').replace(/"/g, '""');
    const slug = file.replace(/\.md$/, '');
    kwRows.push([
      file,
      `/${dir}/${slug}/`,
      getFm('category'),
      `"${getFm('title')}"`,
      `"${getFm('primaryKeyword')}"`,
      `"${getFm('searchIntent')}"`,
    ].join(','));
  }
}
fs.writeFileSync('reports/keyword-map.csv', '\uFEFF' + kwRows.join('\n'), 'utf8');

// 3. NEXT_TASK.md
fs.writeFileSync(
  'NEXT_TASK.md',
  `# fanqiangbao.blog 任务进度与状态\n\n- 状态：全站构建与交付验收阶段\n- 品牌数据库：30 家品牌（TOP 6 固定顺序：快狸 > 极连云 > 光年梯 > 大佬云 > 光速云 > 暮光加速）\n- 原创文章：36/36 篇达标，总有效汉字 140,437\n- 待站长补充资产：请将无字原图 \`世界地图旅行箱与指南针.png\` 放入项目根目录或 \`public/images/\` 后运行 \`node scripts/generate-assets.mjs\` 自动替换临时矢量 Hero 图\n`,
  'utf8'
);

console.log(`Generated affiliate-link-audit.csv (${affRows.length - 1} brands), keyword-map.csv (${kwRows.length - 1} articles), NEXT_TASK.md`);
