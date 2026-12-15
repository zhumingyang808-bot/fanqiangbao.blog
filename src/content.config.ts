import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articleSchema = z.object({
  title: z.string(),
  description: z.string(),
  category: z.enum([
    'core-picks',
    'brand-review',
    'device-guide',
    'software-topic',
    'cost-guide',
    'network-knowledge',
    'troubleshooting',
    'risk-security',
  ]),
  categoryLabel: z.string(),
  primaryKeyword: z.string(),
  searchIntent: z.string(),
  targetChars: z.number().int().positive(),
  publishedAt: z.string(),
  updatedAt: z.string(),
  readingTime: z.string(),
  coreConclusion: z.string(),
  brandSlug: z.string().optional(),
  faqs: z
    .array(
      z.object({
        question: z.string(),
        answer: z.string(),
      })
    )
    .optional(),
  related: z
    .array(
      z.object({
        title: z.string(),
        href: z.string(),
      })
    )
    .optional(),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: articleSchema,
});

const reviews = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/reviews' }),
  schema: articleSchema,
});

export const collections = { guides, reviews };
