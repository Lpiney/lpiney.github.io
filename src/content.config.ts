import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/posts' }),
  schema: z
    .object({
      title: z.string(),
      titleEn: z.string().optional(),
      subtitle: z.string().optional(),
      subtitleEn: z.string().optional(),
      date: z.coerce.date(),
      author: z.string().default('Bruce'),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().optional(),
      featured: z.boolean().default(false),
      plate: z.enum(['orbital']).optional(),
    })
    .strict(),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/pages' }),
  schema: z.object({}).strict(),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/projects' }),
  schema: z
    .object({
      title: z.string(),
      summaryZh: z.string(),
      summaryEn: z.string(),
      category: z.string(),
      status: z.string(),
      started: z.coerce.date(),
      link: z.url().optional(),
    })
    .strict(),
});

export const collections = { posts, pages, projects };
