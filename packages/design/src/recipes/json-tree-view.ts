import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type JsonTreeViewVariantProps = VariantProps<typeof jsonTreeViewRecipe>
export type JsonTreeViewParts = RecipeParts<typeof jsonTreeViewRecipe>

export const jsonTreeViewRecipe = tv({
  defaultVariants: {},
  slots: {
    root: 'rounded-md border border-edge bg-surface p-3',
    tree: 'font-mono text-sm text-ink',
  },
  variants: {},
})
