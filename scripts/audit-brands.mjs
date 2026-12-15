import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

mkdirSync('reports', { recursive: true });

const src = readFileSync('src/data/brands.ts', 'utf8');
const idMatches = [...src.matchAll(/^\s{4}id:\s*'([^']+)'/gm)].map((m) => m[1]);
const nameMatches = [...src.matchAll(/^\s{4}name:\s*'([^']+)'/gm)].map((m) => m[1]);
const rankMatches = [...src.matchAll(/^\s{4}rank:\s*(\d+)/gm)].map((m) => Number(m[1]));
const urlMatches = [...src.matchAll(/^\s{4}registerUrl:\s*'([^']+)'/gm)].map((m) => m[1]);

const expectedTop6 = ['快狸', '极连云', '光年梯', '大佬云', '光速云', '暮光加速'];
const actualTop6 = nameMatches.slice(0, 6);

const top6Ok = expectedTop6.every((n, i) => actualTop6[i] === n);
console.log(`Brands parsed: ${urlMatches.length} | TOP 6 match: ${top6Ok} (${actualTop6.join(' > ')})`);

const brandRows = ['rank,name,registerUrl'];
for (let i = 0; i < urlMatches.length; i++) {
  brandRows.push(`${rankMatches[i] ?? i + 1},"${nameMatches[i] ?? ''}","${urlMatches[i]}"`);
}
writeFileSync('reports/brand-audit.csv', brandRows.join('\n'), 'utf8');

if (!top6Ok || urlMatches.length !== 30) {
  console.error('Brand audit failed!');
  process.exit(1);
}
