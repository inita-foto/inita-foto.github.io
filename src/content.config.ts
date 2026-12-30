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
    }),
  });

export const collections = {
  stories: posts("stories"),
  travelog: posts("travelog"),
};