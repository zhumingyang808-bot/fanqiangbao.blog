import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

export const GET: APIRoute = async () => {
  const guides = await getCollection('guides');
  const reviews = await getCollection('reviews');

  const items = [
    ...guides.map((g) => ({
      title: g.data.title,
      description: g.data.description,
      pubDate: new Date(g.data.publishedAt),
      link: `/guides/${g.id}/`,
    })),
    ...reviews.map((r) => ({
      title: r.data.title,
      description: r.data.description,
      pubDate: new Date(r.data.publishedAt),
      link: `/reviews/${r.id}/`,
    })),
  ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: `${SITE.name}｜${SITE.themeName}`,
    description: SITE.seoDescription,
    site: SITE.url,
    items,
    customData: '<language>zh-cn</language>',
  });
};
