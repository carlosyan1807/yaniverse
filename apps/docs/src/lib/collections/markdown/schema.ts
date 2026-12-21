import { z } from 'astro/zod'

export const markdownSchema = z.object({
  html: z.record(z.string(), z.string()),
})
