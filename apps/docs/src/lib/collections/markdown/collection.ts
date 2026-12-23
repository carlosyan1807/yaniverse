import { defineCollection } from 'astro:content'

import { markdownLoader } from './loader.ts'
import { markdownSchema } from './schema.ts'

export const markdown = defineCollection({
  loader: markdownLoader(),
  schema: markdownSchema,
})
