import { field } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type NumberInputVariantProps = VariantProps<typeof numberInputRecipe>
export type NumberInputParts = RecipeParts<typeof numberInputRecipe>

export const numberInputRecipe = tv({
  defaultVariants: { variant: 'outline', size: 'md', rounded: 'md' },
  slots: {
    ...field.baseSlots,
    decrementTrigger: field.trigger,
    incrementTrigger: field.trigger,
    stepperGroup: 'flex shrink-0 flex-col justify-center gap-px self-stretch',
    stepperUp: [
      'flex flex-1 items-center justify-center rounded-sm text-ink-dim transition-colors hover:bg-ui hover:text-ink',
      '[&_svg]:size-3',
    ],
    stepperDown: [
      'flex flex-1 items-center justify-center rounded-sm text-ink-dim transition-colors hover:bg-ui hover:text-ink',
      '[&_svg]:size-3',
    ],
    scrubber: 'cursor-ew-resize select-none',
    valueText: '',
  },
  variants: { ...field.baseVariants },
})
