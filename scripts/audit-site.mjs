import { readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';

mkdirSync('reports', { recursive: true });

function walkHtml(dir, list = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'pagefind' || entry.name === '_astro') continue;
      walkHtml(full, list);
    } else if (entry.name.endsWith('.html')) {
      list.push(full);
    }
  }
  return list;
}

function fileToUrlPath(distDir, filePath) {
  const rel = path.relative(distDir, filePath).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'index.html'.length);
  return '/' + rel;
}

function auditDist(distDir) {
  const files = walkHtml(distDir);
  const titles = new Map();
  const descs = new Map();
  const indexableUrls = new Set();
  const allUrls = new Set();
  const brokenLinks = [];
  const h1Errors = [];
  const canonicalErrors = [];
  const jsonLdErrors = [];

  for (const f of files) {
    const urlPath = fileToUrlPath(distDir, f);
    allUrls.add(urlPath);
  }

  for (const f of files) {
    const html = readFileSync(f, 'utf8');
    const urlPath = fileToUrlPath(distDir, f);

    // Robots meta
    const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i);
    const isNoindex = robotsMatch ? robotsMatch[1].includes('noindex') : false;
    if (!isNoindex && urlPath !== '/404.html') {
      indexableUrls.add(urlPath);
    }

    // Title
    const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
    const title = titleMatch ? titleMatch[1].trim() : '';
    if (title) {
      if (!titles.has(title)) titles.set(title, []);
      titles.get(title).push(urlPath);
    }

    // Description
    const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    const desc = descMatch ? descMatch[1].trim() : '';
    if (desc) {
      if (!descs.has(desc)) descs.set(desc, []);
      descs.get(desc).push(urlPath);
    }

    // H1 count
    const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
    if (h1Count !== 1) {
      h1Errors.push({ urlPath, h1Count });
    }

    // Canonical
    const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
    const canon = canonMatch ? canonMatch[1] : '';
    if (!canon.startsWith('https://fanqiangbao.blog/')) {
      canonicalErrors.push({ urlPath, canon });
    }

    // JSON-LD
    const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    for (const m of ldMatches) {
      try {
        JSON.parse(m[1]);
      } catch (e) {
        jsonLdErrors.push({ urlPath, err: String(e) });
      }
    }

    // Internal links check
    const hrefMatches = [...html.matchAll(/href="(\/[^"#?]*)(?:[?#][^"]*)?"/gi)];
    for (const m of hrefMatches) {
      const target = m[1];
      if (target.startsWith('/icons/') || target.startsWith('/images/') || target.startsWith('/_astro/') || target.startsWith('/pagefind/') || target === '/rss.xml') {
        continue;
      }
      const normalized = target.endsWith('/') || target.endsWith('.html') ? target : `${target}/`;
      if (!allUrls.has(normalized) && !allUrls.has(target)) {
        brokenLinks.push({ from: urlPath, to: target });
      }
    }
  }

  const dupTitles = [...titles.entries()].filter(([, arr]) => arr.length > 1);
  const dupDescs = [...descs.entries()].filter(([, arr]) => arr.length > 1);

  // Sitemap diff
  let sitemapUrls = new Set();
  const smIndex = path.join(distDir, 'sitemap-index.xml');
  if (existsSync(smIndex)) {
    const idxXml = readFileSync(smIndex, 'utf8');
    const subFiles = [...idxXml.matchAll(/<loc>https:\/\/fanqiangbao\.blog\/([^<]+)<\/loc>/g)].map((m) => m[1]);
    for (const sub of subFiles) {
      const subPath = path.join(distDir, sub);
      if (existsSync(subPath)) {
        const subXml = readFileSync(subPath, 'utf8');
        for (const loc of subXml.matchAll(/<loc>https:\/\/fanqiangbao\.blog(\/[^<]*)<\/loc>/g)) {
          sitemapUrls.add(loc[1]);
        }
      }
    }
  }

  const inSitemapNotIndexable = [...sitemapUrls].filter((u) => !indexableUrls.has(u));
  const indexableNotInSitemap = [...indexableUrls].filter((u) => !sitemapUrls.has(u));

  return {
    distDir,
    totalHtmlPages: files.length,
    indexableCount: indexableUrls.size,
    sitemapCount: sitemapUrls.size,
    inSitemapNotIndexable,
    indexableNotInSitemap,
    brokenLinksCount: brokenLinks.length,
    brokenLinks: brokenLinks.slice(0, 20),
    dupTitlesCount: dupTitles.length,
    dupDescsCount: dupDescs.length,
    h1Errors,
    canonicalErrors,
    jsonLdErrors,
    hasPagefind: existsSync(path.join(distDir, 'pagefind', 'pagefind.js')),
    hasRss: existsSync(path.join(distDir, 'rss.xml')),
    hasRobots: existsSync(path.join(distDir, 'robots.txt')),
    robotsTxt: existsSync(path.join(distDir, 'robots.txt')) ? readFileSync(path.join(distDir, 'robots.txt'), 'utf8').trim() : '',
  };
}

const report = {};
if (existsSync('dist')) report.preview = auditDist('dist');
if (existsSync('dist-prod')) report.production = auditDist('dist-prod');

writeFileSync('reports/site-audit.json', JSON.stringify(report, null, 2), 'utf8');
console.log(JSON.stringify(report, null, 2));
