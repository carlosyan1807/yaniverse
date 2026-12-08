import { focusRing } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type ToggleVariantProps = VariantProps<typeof toggleRecipe>
export type ToggleParts = RecipeParts<typeof toggleRecipe>

export const toggleRecipe = tv({
  defaultVariants: { intent: 'neutral', size: 'md' },
  slots: {
    root: [
      'relative inline-flex aspect-square cursor-pointer items-center justify-center overflow-hidden rounded-md bg-transparent text-ink-dim transition-colors hover:bg-surface hover:text-ink data-[state=on]:bg-surface data-[state=on]:text-ink',
      focusRing.pseudo.default,
    ],
    indicator: 'transition-all',
  },
  variants: {
    /**
     * 尺寸，控制控件高度与字号。
     */
    size: {
      sm: { root: 'h-8 text-sm' },
      md: { root: 'h-9 text-base' },
      lg: { root: 'h-10 text-lg' },
    },
    /**
     * 语义意图，控制悬停与选中态颜色。
     */
    intent: {
      neutral: {},
      primary: {
        root: 'hover:bg-primary-surface hover:text-on-primary data-[state=on]:bg-primary-surface data-[state=on]:text-on-primary',
      },
      info: {
        root: 'hover:bg-info-surface hover:text-on-info data-[state=on]:bg-info-surface data-[state=on]:text-on-info',
      },
      success: {
        root: 'hover:bg-success-surface hover:text-on-success data-[state=on]:bg-success-surface data-[state=on]:text-on-success',
      },
      warning: {
        root: 'hover:bg-warning-surface hover:text-on-warning data-[state=on]:bg-warning-surface data-[state=on]:text-on-warning',
      },
      danger: {
        root: 'hover:bg-danger-surface hover:text-on-danger data-[state=on]:bg-danger-surface data-[state=on]:text-on-danger',
      },
    },
  },
})
