import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type DateInputVariantProps = VariantProps<typeof dateInputRecipe>
export type DateInputParts = RecipeParts<typeof dateInputRecipe>

export const dateInputRecipe = tv({
  defaultVariants: {},
  slots: {
    root: 'flex flex-col gap-1',
    label: 'text-sm font-medium text-ink',
    control: 'flex items-center rounded-md border border-edge bg-surface px-3 py-1.5',
    segmentGroup: 'flex items-center',
    segment: 'rounded-sm px-0.5 text-ink tabular-nums',
  },
  variants: {},
})
