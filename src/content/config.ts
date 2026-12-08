import { defineCollection, z } from 'astro:content';

const books = defineCollection({
  type: 'data',
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    description: z.string(),
    longDescription: z.string(),
    coverImage: z.string().optional(),
    publishDate: z.string(),
    isbn: z.string().optional(),
    genre: z.array(z.string()),
    buyLinks: z.object({
      amazon: z.string().optional(),
      barnesAndNoble: z.string().optional(),
      bookshop: z.string().optional(),
    }).optional(),
    featured: z.boolean().default(false),
    quotes: z.array(z.string()).optional(),
  }),
});

export const collections = {
  books,
};
