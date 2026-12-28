import { defineCollection, defineContentConfig, z } from "@nuxt/content";

export default defineContentConfig({
  collections: {
    content: defineCollection({
      type: "page",
      source: "**/*.md",
      schema: z.object({
        title: z.string(),
        description: z.string().optional(),
      }),
    }),
    projects: defineCollection({
      type: "data",
      source: "projects/*.yml",
      schema: z.object({
        title: z.string(),
        image: z.string(),
        href: z.string().optional(),
        description: z.string().optional(),
        sort: z.number().optional(),
      }),
    }),
    writing: defineCollection({
      type: "data",
      source: "writing/*.yml",
      schema: z.object({
        title: z.string(),
        description: z.string().optional(),
        date: z.string().optional(),
      }),
    }),
  },
});
