import type { APIRoute } from 'astro';

export const GET: APIRoute = () => {
  const isProdIndexable = import.meta.env.PUBLIC_INDEXABLE === 'true' || process.env.PUBLIC_INDEXABLE === 'true';

  const body = isProdIndexable
    ? `User-agent: *\nAllow: /\n\nSitemap: https://fanqiangbao.blog/sitemap-index.xml\n`
    : `User-agent: *\nDisallow: /\n`;

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
