import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = (folder: string) =>
  defineCollection({
    loader: glob({ pattern: "**/*.md", base: `./src/content/${folder}` }),
    schema: z.object({
      title: z.string(),
      date: z.coerce.date(),
      cover: z.string().optional(),
      tags: z.array(z.string()).default([]),
      blocks: z.array(z.discriminatedUnion("type", [
        z.object({ type: z.literal("text"), text: z.string() }),
        z.object({
          type: z.literal("photo"),
          image: z.string(),
          caption: z.string().optional(),
          layout: z.enum(["full", "medium", "left", "right"]).default("medium"),
        }),
])).default([]),
    }),
  });

export const collections = {
  stories: posts("stories"),
  travelog: posts("travelog"),
};