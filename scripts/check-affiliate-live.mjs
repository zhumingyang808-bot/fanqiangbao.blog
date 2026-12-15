import fs from 'node:fs';

const csv = fs.readFileSync('reports/affiliate-link-audit.csv', 'utf8').trim().split('\n').slice(1);
const out = ['rank,name,registerUrl,status,finalUrl'];

for (const row of csv) {
  const cols = row.split(',');
  const rank = cols[0];
  const name = cols[2];
  const url = cols[4].replace(/^"|"$/g, '');
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 6000);
    const res = await fetch(url, { method: 'GET', redirect: 'follow', signal: ctrl.signal });
    clearTimeout(t);
    out.push([rank, name, `"${url}"`, res.status, `"${res.url}"`].join(','));
    console.log(`${rank} ${name}: ${res.status} -> ${res.url}`);
  } catch (e) {
    out.push([rank, name, `"${url}"`, `ERR:${e.name || 'fetch'}`, '""'].join(','));
    console.log(`${rank} ${name}: ERR ${e.message}`);
  }
}

fs.writeFileSync('reports/affiliate-link-live.csv', '\uFEFF' + out.join('\n'), 'utf8');
console.log('Saved reports/affiliate-link-live.csv');
