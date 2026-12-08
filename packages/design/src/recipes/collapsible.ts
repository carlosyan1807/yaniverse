import { focusRing } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type CollapsibleVariantProps = VariantProps<typeof collapsibleRecipe>
export type CollapsibleParts = RecipeParts<typeof collapsibleRecipe>

export const collapsibleRecipe = tv({
  defaultVariants: {},
  slots: {
    root: '',
    trigger: focusRing.pseudo.default,
    indicator: '',
    content: [
      'overflow-hidden',
      'data-[state=open]:animate-expand-height',
      'data-[state=closed]:animate-collapse-height',
    ],
  },
  variants: {},
})
