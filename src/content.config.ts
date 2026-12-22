import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const lang = z.enum(['en', 'es']);

const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    lang,
    order: z.number(),
    kicker: z.string(),
    summary: z.string(),
    role: z.string(),
    period: z.string(),
    repo: z.url().optional(),
    private: z.boolean().default(false),
    stack: z.array(z.string()),
    problem: z.string(),
    context: z.string(),
    decisions: z.array(
      z.object({
        title: z.string(),
        context: z.string(),
        decision: z.string(),
        consequence: z.string(),
      }),
    ),
    outcomes: z.array(z.string()),
    cover: image().optional(),
    coverAlt: z.string().optional(),
    coverCaption: z.string().optional(),
    /** Point of the image that every crop keeps in view, as a CSS object-position. */
    coverFocus: z.string().optional(),
    diagram: z.enum(['hexagonal', 'pipeline', 'corpus']).optional(),
    snippets: z
      .array(z.object({ label: z.string(), file: z.string(), lang: z.string(), code: z.string() }))
      .optional(),
  }),
});

const atelier = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/atelier' }),
  schema: z.object({
    title: z.string(),
    lang,
    order: z.number(),
    numeral: z.string(),
    theme: z.string(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    lang,
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    cover: image().optional(),
    coverAlt: z.string().optional(),
    coverCaption: z.string().optional(),
    /** Point of the image that every crop keeps in view, as a CSS object-position. */
    coverFocus: z.string().optional(),
  }),
});

export const collections = { works, atelier, blog };
