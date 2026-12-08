import { focusRing } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type AccordionVariantProps = VariantProps<typeof accordionRecipe>
export type AccordionParts = RecipeParts<typeof accordionRecipe>

export const accordionRecipe = tv({
  defaultVariants: { fullWidth: true },
  slots: {
    root: '',
    item: 'mb-1 last:mb-0',
    itemContent: [
      'overflow-hidden',
      'data-[state=open]:animate-expand-height',
      'data-[state=closed]:animate-collapse-height',
    ],
    itemIndicator: 'rotate-0 transition-transform data-[state=open]:-rotate-90',
    itemTrigger: [
      'flex w-full cursor-pointer items-center justify-between gap-2 rounded bg-surface px-3 py-3',
      focusRing.pseudo.default,
    ],
  },
  variants: {
    /**
     * 是否占满父容器宽度。
     */
    fullWidth: {
      true: { root: 'w-full' },
      false: {},
    },
  },
})
