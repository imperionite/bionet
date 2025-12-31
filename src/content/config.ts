import { z, defineCollection, type CollectionEntry } from "astro:content";

const caseStudies = defineCollection({
  schema: z.object({
    title: z.string().max(120),
    date: z.coerce.date(),
    excerpt: z.string().max(200),
    tech: z.array(z.string().min(1).max(30)).min(1),
    featured: z.boolean().optional().default(false),
    links: z
      .object({
        caseStudy: z.string().url().optional(),
        demo: z.string().url().optional(),
        code: z.string().url().optional(),
        docs: z.string().url().optional(),
      })
      .optional(),
  }),
});

const projectsCollection = defineCollection({
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    type: z.string(), // as project type e.g. frontend, backend, fullstack etc
    featured: z.boolean().default(false),
    tech: z.array(z.string()),
    links: z
      .object({
        caseStudy: z.string().url().optional(),
        demo: z.string().url().optional(),
        code: z.string().url().optional(),
        docs: z.string().url().optional(),
      })
      .optional(),
  }),
});

export const collections = {
  projects: projectsCollection,
  caseStudies: caseStudies,
};

// export type CaseStudy = CollectionEntry<"caseStudies">;
