import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
const integrations = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/integrations" }),
  schema: z.object({
    bgColor: z.string().optional(),
    email: z.string(),
    integration: z.string(),
    description: z.string(),
    permissions: z.array(z.string()),
    details: z.array(z.object({
      title: z.string(),
      value: z.string(),
      url: z.optional(z.string()),
    })),
    logo: z.object({
      url: z.string(),
      alt: z.string(),
    }),
  }),
});
 const team = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/team" }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    intro: z.string(),
    education: z.array(z.string()),
    experience: z.array(z.string()),
    avatar: z.object({
      url: z.string(),
      alt: z.string(),
    }),
  }),
});
const helpcenter = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/helpcenter" }),
  schema: z.object({
    iconId: z.string().optional(), 
    page: z.string(),
    description: z.string(),
    category: z.string().optional(),
    keywords: z.array(z.string()).optional(),
    lastUpdated: z.string().optional(),
    faq: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .optional(), 
  }),
});
const customers = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/customers" }),
  schema: z.object({
    customer: z.string(),
    bgColor: z.string().optional(),
    ctaTitle: z.string().optional(),
    testimonial: z.string().optional(),
    partnership: z.string().optional(),
    avatar: z.object({
      url: z.string(),
      alt: z.string(),
    }),
    challengesAndSolutions: z.array(z.object({
      title: z.string(),
      content: z.string(),
    })),
results: z.array(z.string()),
    about: z.string(),
    details: z.record(z.string(), z.string()),
    logo: z.object({
      url: z.string(),
      alt: z.string(),
    }),
  }),
});
const changelog = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/changelog" }),
  schema: z.object({
    page: z.string(),
    description: z.string(),
    pubDate: z.date(),
    image: z.object({
        url: z.string(),
        alt: z.string()
      }),
  }),
});
const infopages = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/infopages" }),
  schema: z.object({
    page: z.string(),
    pubDate: z.date().optional(),
  }),
});
export const collections = {
  team: team,
  infopages: infopages,
  changelog: changelog,
  customers: customers,
  helpcenter: helpcenter,
  integrations: integrations,
};
