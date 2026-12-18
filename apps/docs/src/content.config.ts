import { defineCollection } from 'astro:content'
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders'
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema'
import { z } from 'astro/zod'
export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
  i18n: defineCollection({
    loader: i18nLoader(),
    schema: i18nSchema({
      extend: z.object({
        'app.copyright': z.string().optional(),
        'app.credit': z.string().optional(),
        'component.table.name': z.string().optional(),
        'component.table.type': z.string().optional(),
        'component.table.default': z.string().optional(),
        'component.table.noDefault': z.string().optional(),
        'component.table.description': z.string().optional(),
        'component.table.attribute': z.string().optional(),
        'component.table.recipeAxis': z.string().optional(),
        'component.props.utilities': z.string().optional(),
        'component.props.asChild': z.string().optional(),
        'component.props.classNames': z.string().optional(),
        'component.props.styles': z.string().optional(),
        'component.stage.resizeLabel': z.string().optional(),
        'component.preview.showCode': z.string().optional(),
        'component.preview.hideCode': z.string().optional(),
        'component.part.element.tooltip': z.string().optional(),
        'component.part.element.none': z.string().optional(),
        'expressiveCode.collapsedLines': z.string().optional(),
        'expressiveCode.collapseLines': z.string().optional(),
      }),
    }),
  }),
}
