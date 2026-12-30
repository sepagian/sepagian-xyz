import { defineCollection, defineContentConfig } from "@nuxt/content";
import {
  defineOgImageSchema,
  defineRobotsSchema,
  defineSchemaOrgSchema,
  defineSitemapSchema,
} from "@nuxtjs/seo/content";
import { z } from "zod";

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
        email: z.string().optional(),
        channels: z
          .array(
            z.object({
              label: z.string(),
              value: z.string().optional(),
              href: z.string(),
              icon: z.string().optional(),
            })
          )
          .optional(),
        sort: z.number().optional(),
        date: z.string().optional(),
        robots: defineRobotsSchema(),
        sitemap: defineSitemapSchema(),
        ogImage: defineOgImageSchema(),
        schemaOrg: defineSchemaOrgSchema(),
      }),
    }),
  },
});
