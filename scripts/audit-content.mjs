import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';

mkdirSync('reports', { recursive: true });

const FORBIDDEN_INTERNAL = [
  '原始资料', '统一数据源', '站长已确认', '内部字段', '禁止虚构',
  '本站编辑目标', '为保证数据客观', '当前项目', '本轮建设', '根据后台数据',
  '开发阶段', '本次审计', '未核实', '未测试', '商业指定顺序', '非实测排名',
  '本站尚未独立实测', '尚未实测', '规则待核实', '榜单顺序为商业合作排序',
];

function stripFrontmatterAndCode(md) {
  let text = md.replace(/^---[\s\S]*?---\s*/, '');
  text = text.replace(/```[\s\S]*?```/g, '');
  text = text.replace(/`[^`]*`/g, '');
  text = text.replace(/https?:\/\/[^\s)]+/g, '');
  text = text.replace(/<[^>]+>/g, '');
  return text;
}

function countChineseChars(text) {
  const matches = text.match(/[\u4e00-\u9fff]/g);
  return matches ? matches.length : 0;
}

function getFrontmatterField(md, key) {
  const m = md.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'));
  return m ? m[1].trim().replace(/^['"]|['"]$/g, '') : '';
}

function collectFiles(dir, prefixUrl) {
  if (!readdirSync(dir, { withFileTypes: true })) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const full = path.join(dir, f);
      const raw = readFileSync(full, 'utf8');
      const body = stripFrontmatterAndCode(raw);
      const chars = countChineseChars(body);
      const target = Number(getFrontmatterField(raw, 'targetChars') || 3500);
      const title = getFrontmatterField(raw, 'title');
      const keyword = getFrontmatterField(raw, 'primaryKeyword');
      const intent = getFrontmatterField(raw, 'searchIntent');
      const slug = f.replace(/\.md$/, '');
      const forbiddenHits = FORBIDDEN_INTERNAL.filter((w) => body.includes(w));
      return {
        file: f,
        url: `${prefixUrl}${slug}/`,
        title,
        chars,
        target,
        ratio: Number(((chars / target) * 100).toFixed(1)),
        keyword,
        intent,
        body,
        forbiddenHits,
      };
    });
}

const guides = collectFiles('src/content/guides', '/guides/');
const reviews = collectFiles('src/content/reviews', '/reviews/');
const all = [...guides, ...reviews];

const totalChars = all.reduce((acc, a) => acc + a.chars, 0);
const metCount = all.filter((a) => a.chars >= a.target).length;
const csvLines = ['title,file,url,chars,target,ratio_pct,primaryKeyword,searchIntent,forbidden_hits'];
for (const a of all) {
  csvLines.push(
    `"${a.title.replace(/"/g, '""')}","${a.file}","${a.url}",${a.chars},${a.target},${a.ratio},"${a.keyword}","${a.intent}","${a.forbiddenHits.join('|')}"`
  );
}
writeFileSync('reports/article-progress.csv', csvLines.join('\n'), 'utf8');

// 630-pair 4-gram Jaccard similarity check
function shingles(str, k = 8) {
  const clean = str.replace(/[^\u4e00-\u9fff]/g, '');
  const set = new Set();
  for (let i = 0; i <= clean.length - k; i++) {
    set.add(clean.slice(i, i + k));
  }
  return set;
}

const shingled = all.map((a) => ({ ...a, set: shingles(a.body, 8) }));
const simLines = ['article_a,article_b,jaccard_pct'];
let highSim = 0;
for (let i = 0; i < shingled.length; i++) {
  for (let j = i + 1; j < shingled.length; j++) {
    const a = shingled[i];
    const b = shingled[j];
    let inter = 0;
    for (const s of a.set) {
      if (b.set.has(s)) inter++;
    }
    const union = a.set.size + b.set.size - inter;
    const jac = union > 0 ? Number(((inter / union) * 100).toFixed(2)) : 0;
    if (jac > 8) highSim++;
    simLines.push(`"${a.file}","${b.file}",${jac}`);
  }
}
writeFileSync('reports/content-similarity.csv', simLines.join('\n'), 'utf8');

console.log(`Articles: ${all.length} | Total Chinese Chars: ${totalChars} | Target Met: ${metCount}/${all.length} | High Similarity Pairs (>8%): ${highSim}`);
const badWords = all.filter((a) => a.forbiddenHits.length > 0);
if (badWords.length > 0) {
  console.error('Forbidden words found:', badWords.map((b) => `${b.file}: ${b.forbiddenHits.join(',')}`));
  process.exit(1);
}
