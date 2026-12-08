import { focusRing } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import { buttonRecipe } from './button.ts'
import type { RecipeParts } from './types.ts'
export type StepsVariantProps = VariantProps<typeof stepsRecipe>
export type StepsParts = RecipeParts<typeof stepsRecipe>

export const stepsRecipe = tv({
  defaultVariants: {},
  slots: {
    root: 'flex flex-col gap-4',
    list: 'flex items-center justify-between text-sm',
    item: 'flex flex-1 items-center gap-2 last:flex-none',
    // next/prevTrigger 由 buttonRecipe 自带焦点环，此处只补步骤触发器
    trigger: ['flex items-center gap-2 text-ink-dim data-current:text-ink', focusRing.pseudo.default],
    indicator: [
      'flex h-8 w-8 items-center justify-center',
      'rounded-full border-2 border-seam',
      'text-sm text-ink-dim',
      'data-current:border-primary data-current:bg-primary data-current:text-on-primary',
      'data-complete:border-success data-complete:bg-transparent data-complete:text-success',
    ],
    separator: 'h-px flex-1 bg-seam data-complete:bg-success',
    content: 'text-ink',
    completedContent: 'text-success',
    progress: 'text-sm text-ink-dim',
    nextTrigger: buttonRecipe({ intent: 'primary' }),
    prevTrigger: buttonRecipe({ intent: 'neutral' }),
  },
  variants: {},
})
