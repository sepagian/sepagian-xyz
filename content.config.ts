import { defineCollection, defineContentConfig, z } from "@nuxt/content";

export default defineContentConfig({
  collections: {
    content: defineCollection({
      type: "page",
      source: "**/*.md",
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
  },
});
