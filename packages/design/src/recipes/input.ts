import { field } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type InputVariantProps = VariantProps<typeof inputRecipe>
export type InputParts = RecipeParts<typeof inputRecipe>

export const inputRecipe = tv({
  defaultVariants: { variant: 'outline', size: 'md', rounded: 'md' },
  slots: {
    ...field.baseSlots,
    count: 'pointer-events-none text-[0.875em] text-ink-dim tabular-nums data-exceeded:text-danger',
  },
  variants: { ...field.baseVariants },
})
