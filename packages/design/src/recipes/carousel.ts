import { focusRing } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type CarouselVariantProps = VariantProps<typeof carouselRecipe>
export type CarouselParts = RecipeParts<typeof carouselRecipe>

export const carouselRecipe = tv({
  defaultVariants: {},
  slots: {
    root: 'relative flex flex-col gap-2',
    itemGroup: 'flex overflow-hidden',
    item: 'min-w-0 shrink-0 grow-0 basis-full',
    control: 'flex items-center justify-between',
    prevTrigger: ['rounded-full border border-edge p-2 text-ink-dim hover:text-ink', focusRing.pseudo.default],
    nextTrigger: ['rounded-full border border-edge p-2 text-ink-dim hover:text-ink', focusRing.pseudo.default],
    indicatorGroup: 'flex items-center justify-center gap-1',
    indicator: ['h-2 w-2 rounded-full bg-edge data-current:bg-primary', focusRing.pseudo.tight],
    autoplayTrigger: ['rounded-md border border-edge p-1 text-ink-dim hover:text-ink', focusRing.pseudo.tight],
    autoplayIndicator: '',
    progressText: 'text-xs text-ink-dim',
  },
  variants: {},
})
