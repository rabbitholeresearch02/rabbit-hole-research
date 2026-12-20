import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const exhibits = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/exhibits' }),
  schema: z.object({
    title: z.string(),
    number: z.string(),
    gallery: z.enum(['movies-and-series', 'myth', 'history', 'concepts', 'industries', 'sports', 'field-guide']),
    dek: z.string(),
    date: z.coerce.date(),
    status: z.enum(['published', 'in-research']).default('published'),
    featured: z.boolean().default(false),
    figure: z.enum(['ball', 'book', 'none']).default('none'),
    figureCaption: z.string().optional(),
    readingTime: z.string().optional(),
    evidence: z.string().optional(),
    summary: z.array(z.string()).default([]),
    method: z.string().optional(),
    sources: z
      .array(z.object({ title: z.string(), url: z.string().optional(), note: z.string().optional() }))
      .default([]),
  }),
});

export const collections = { exhibits };
