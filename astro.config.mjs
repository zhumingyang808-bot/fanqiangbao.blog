import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const isProdIndexable = process.env.PUBLIC_INDEXABLE === 'true';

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
    shikiConfig: {
      theme: 'github-light',
    },
  },
});
