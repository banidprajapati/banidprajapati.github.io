import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    order: z.number(), // position on the desk
    title: z.string(),
    tagline: z.string(), // short line on the card
    lead: z.string(), // sentence under the title on the project page
    color: z.string(), // card and page background
    tilt: z.number(), // degrees
    width: z.number(), // card width, relative to screen height
    radius: z.string().default('0'),
    steps: z.array(z.object({ name: z.string(), text: z.string() })),
    results: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    note: z.string().optional(), // with no results, shown as "What's missing"
    where: z.string(),
    builtWith: z.string(),
    code: z.url().optional(),
  }),
});

export const collections = { projects };
