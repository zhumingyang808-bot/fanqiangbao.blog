import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';

const isProdIndexable = process.env.PUBLIC_INDEXABLE === 'true';

const brandsSrc = fs.readFileSync(new URL('./src/data/brands.ts', import.meta.url), 'utf8');
const affiliateHosts = new Set(
  [...brandsSrc.matchAll(/registerUrl:\s*'([^']+)'/g)]
    .map((m) => {
      try {
        return new URL(m[1]).hostname;
      } catch {
        return '';
      }
    })
    .filter(Boolean)
);

function rehypeAffiliateLinks() {
  return (tree) => {
    const walk = (node) => {
      if (!node || typeof node !== 'object') return;
      if (node.type === 'element' && node.tagName === 'a' && node.properties?.href) {
        const href = String(node.properties.href);
        if (/^https?:\/\//i.test(href)) {
          try {
            const host = new URL(href).hostname;
            if (affiliateHosts.has(host)) {
              node.properties.target = '_blank';
              node.properties.rel = 'sponsored nofollow noopener noreferrer';
            }
          } catch {
            // ignore invalid URL
          }
        }
      }
      if (Array.isArray(node.children)) {
        for (const child of node.children) walk(child);
      }
    };
    walk(tree);
  };
}

export default defineConfig({
  site: 'https://fanqiangbao.blog',
  trailingSlash: 'always',
  outDir: isProdIndexable ? 'dist-prod' : 'dist',
  integrations: [
    sitemap({
      filter: (page) => {
        if (!isProdIndexable) return false;
        const url = new URL(page);
        if (url.pathname === '/search/' || url.pathname === '/404.html' || url.pathname === '/404/') {
          return false;
        }
        const top6BrandPaths = new Set([
          '/brands/',
          '/brands/kuaili/',
          '/brands/jilianyun/',
          '/brands/guangnianti/',
          '/brands/dalaoyun/',
          '/brands/guangsuyun/',
          '/brands/muguangjiasu/',
        ]);
        if (url.pathname.startsWith('/brands/') && !top6BrandPaths.has(url.pathname)) {
          return false;
        }
        return true;
      },
    }),
  ],
  markdown: {
    rehypePlugins: [rehypeAffiliateLinks],
    shikiConfig: {
      theme: 'github-light',
    },
  },
});
