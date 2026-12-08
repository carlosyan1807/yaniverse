import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'

export type SkeletonVariantProps = VariantProps<typeof skeletonRecipe>

export const skeletonRecipe = tv({
  defaultVariants: { variant: 'pulse' },

  base: 'pointer-events-none relative overflow-hidden rounded bg-seam',
  variants: {
    /**
     * 外观变体，控制静态、脉冲或微光效果。
     */
    variant: {
      subtle: 'bg-ui',
      pulse: 'animate-pulse',
      shimmer: [
        'before:opacity-100',
        'before:absolute',
        'before:inset-0',
        'before:-translate-x-full',
        'before:animate-shimmer',
        'before:border-t',
        'before:border-edge',
        'before:bg-linear-to-r',
        'before:from-transparent',
        'before:via-edge',
        'before:to-transparent',
      ],
    },
  },
})
