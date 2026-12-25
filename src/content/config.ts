import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    /** Title for search results, up to about 60 characters */
    seoTitle: z.string().optional(),
    description: z.string(),
    category: z.enum([
      'Cloud Infrastructure',
      'DevOps',
      'Platform Engineering',
      'IAM & Security',
      'Automation',
      'Developer Tools',
      'AI Engineering',
    ]),
    technologies: z.array(z.string()),
    image: z.string().optional(),
    banner: z.string().optional(),
    problem: z.string().optional(),
    approach: z.string().optional(),
    architecture: z.string().optional(),
    outcomes: z.string().optional(),
    githubUrl: z.string().url().optional(),
    demoUrl: z.string().url().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    year: z.string().optional(),
    status: z.enum(['completed', 'active', 'in-progress', 'open-source']).default('completed'),
  }),
});

const articles = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    /** Shorter title for search results, up to about 60 characters */
    seoTitle: z.string().optional(),
    description: z.string(),
    pubDate: z.date(),
    updatedDate: z.date().optional(),
    author: z.string().default('Mobarak Hosen'),
    category: z.enum([
      'Cloud Computing',
      'DevOps & Automation',
      'Kubernetes & Containers',
      'Platform Engineering',
      'Infrastructure as Code',
      'IAM & Identity Management',
      'Cybersecurity',
      'Linux Administration',
      'Technical Troubleshooting',
    ]),
    tags: z.array(z.string()).default([]),
    coverImage: z.string().optional(),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
    accessLevel: z.enum(['public', 'free', 'premium']).default('public'),
    bookSlug: z.string().optional(),
    chapterNumber: z.number().optional(),
    readingTime: z.string().optional(),
  }),
});

const books = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    coverImage: z.string().optional(),
    author: z.string().default('Mobarak Hosen'),
    pubDate: z.date(),
    updatedDate: z.date().optional(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    difficulty: z.enum(['Beginner', 'Intermediate', 'Advanced']).default('Intermediate'),
    featured: z.boolean().default(false),
    status: z.enum(['in-progress', 'complete', 'planned']).default('in-progress'),
    chapters: z.array(
      z.object({
        number: z.number(),
        title: z.string(),
        slug: z.string().optional(),
        accessLevel: z.enum(['public', 'free', 'premium']).default('public'),
        description: z.string().optional(),
      })
    ).default([]),
  }),
});

export const collections = {
  projects,
  articles,
  books,
};

