import { field } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type PasswordInputVariantProps = VariantProps<typeof passwordInputRecipe>
export type PasswordInputParts = RecipeParts<typeof passwordInputRecipe>

export const passwordInputRecipe = tv({
  defaultVariants: { variant: 'outline', size: 'md', rounded: 'md' },
  slots: {
    ...field.baseSlots,
    visibilityTrigger: field.trigger,
    indicator: '',
  },
  variants: { ...field.baseVariants },
})
