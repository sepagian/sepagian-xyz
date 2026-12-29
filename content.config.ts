import { defineCollection, defineContentConfig, z } from "@nuxt/content";

export default defineContentConfig({
  collections: {
    content: defineCollection({
      type: "page",
      source: "**/*.md",
      schema: z.object({
        title: z.string(),
        description: z.string().optional(),
        image: z.string().optional(),
        href: z.string().optional(),
        sort: z.number().optional(),
        date: z.string().optional(),
      }),
    }),
  },
});
