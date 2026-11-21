import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const postSchema = z.object({
    title: z.string(),
    excerpt: z.string(),
    category: z.string(),
    date: z.date(),
    coverImage: z.string(),
    coverImageAlt: z.string(),
    readTime: z.string(),
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: postSchema,
});

// Artículos en inglés (/en/blog/). El slug en español de cada uno está en src/i18n (blogSlugs).
const blogEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog-en' }),
  schema: postSchema,
});

export const collections = { blog, blogEn };