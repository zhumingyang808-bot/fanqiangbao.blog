import fs from 'node:fs';
import path from 'node:path';

const brandsSrc = fs.readFileSync('src/data/brands.ts', 'utf8');
const rawRegisterUrls = new Set([...brandsSrc.matchAll(/registerUrl:\s*'([^']+)'/g)].map((m) => m[1]));
const affiliateHosts = new Set(
  [...rawRegisterUrls].map((u) => {
    try {
      return new URL(u).hostname;
    } catch {
      return '';
    }
  }).filter(Boolean)
);

function decodeEntities(str) {
  return str.replace(/&amp;/g, '&');
}

function getAllHtml(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...getAllHtml(p));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out.sort();
}

const htmlFiles = getAllHtml('dist-prod');

let totalCommercialLinks = 0;
let missingBlank = 0;
let missingSponsored = 0;
let missingNofollow = 0;
let missingNoopener = 0;
let missingNoreferrer = 0;
let urlChanged = 0;
let internalNofollow = 0;
let nonCommercialSponsored = 0;
const failures = [];

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const anchors = [...html.matchAll(/<a\b([^>]*)>/gi)];
  for (const m of anchors) {
    const attrs = m[1];
    const hrefMatch = attrs.match(/\bhref\s*=\s*"([^"]*)"/i) || attrs.match(/\bhref\s*=\s*'([^']*)'/i);
    if (!hrefMatch) continue;
    const href = decodeEntities(hrefMatch[1]);
    const relMatch = attrs.match(/\brel\s*=\s*"([^"]*)"/i) || attrs.match(/\brel\s*=\s*'([^']*)'/i);
    const relTokens = new Set((relMatch ? relMatch[1] : '').toLowerCase().split(/\s+/).filter(Boolean));
    const targetMatch = attrs.match(/\btarget\s*=\s*"([^"]*)"/i) || attrs.match(/\btarget\s*=\s*'([^']*)'/i);
    const target = targetMatch ? targetMatch[1].toLowerCase() : '';

    if (href.startsWith('/') || href.startsWith('#') || href.startsWith('mailto:')) {
      if (relTokens.has('nofollow')) {
        internalNofollow++;
        failures.push({ file, href, reason: 'internal link has nofollow' });
      }
      continue;
    }

    if (/^https?:\/\//i.test(href)) {
      let host = '';
      try {
        host = new URL(href).hostname;
      } catch {
        continue;
      }
      if (affiliateHosts.has(host)) {
        totalCommercialLinks++;
        if (!rawRegisterUrls.has(href)) {
          urlChanged++;
          failures.push({ file, href, reason: 'affiliate URL differs from brands.ts' });
        }
        if (target !== '_blank') {
          missingBlank++;
          failures.push({ file, href, reason: 'missing target="_blank"' });
        }
        if (!relTokens.has('sponsored')) {
          missingSponsored++;
          failures.push({ file, href, reason: 'missing rel=sponsored' });
        }
        if (!relTokens.has('nofollow')) {
          missingNofollow++;
          failures.push({ file, href, reason: 'missing rel=nofollow' });
        }
        if (!relTokens.has('noopener')) {
          missingNoopener++;
          failures.push({ file, href, reason: 'missing rel=noopener' });
        }
        if (!relTokens.has('noreferrer')) {
          missingNoreferrer++;
          failures.push({ file, href, reason: 'missing rel=noreferrer' });
        }
      } else {
        if (relTokens.has('sponsored')) {
          nonCommercialSponsored++;
          failures.push({ file, href, reason: 'non-commercial link has sponsored' });
        }
      }
    }
  }
}

console.log(JSON.stringify({
  scannedHtmlPages: htmlFiles.length,
  totalCommercialLinks,
  missingBlank,
  missingSponsored,
  missingNofollow,
  missingNoopener,
  missingNoreferrer,
  urlChanged,
  internalNofollow,
  nonCommercialSponsored,
  failures,
}, null, 2));
