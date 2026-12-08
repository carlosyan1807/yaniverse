import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type FieldsetVariantProps = VariantProps<typeof fieldsetRecipe>
export type FieldsetParts = RecipeParts<typeof fieldsetRecipe>

export const fieldsetRecipe = tv({
  defaultVariants: {},
  slots: {
    root: 'flex flex-col gap-2 rounded-md border border-edge p-4',
    legend: 'px-1 font-semibold text-ink',
    helperText: 'text-sm text-ink-dim',
    errorText: 'flex items-center gap-1 text-sm text-on-danger',
  },
  variants: {},
})
