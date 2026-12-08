import { focusRing, motion, overlay } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type PopoverVariantProps = VariantProps<typeof popoverRecipe>
export type PopoverParts = RecipeParts<typeof popoverRecipe>

export const popoverRecipe = tv({
  defaultVariants: { rounded: 'md', border: true },
  slots: {
    root: '',
    trigger: focusRing.pseudo.default,
    indicator: '',
    positioner: '',
    content: [
      'relative flex w-full flex-col bg-surface px-3 py-1',
      overlay.zContent,
      overlay.transformOrigin,
      motion.open.fade,
      motion.open.zoom,
      motion.closed.fade,
    ],
    title: 'text-base font-semibold text-ink',
    description: 'text-sm text-ink-dim',
    arrow: ['text-surface', overlay.arrowSize],
    arrowTip: overlay.arrowBackground,
    closeTrigger: ['absolute inset-e-2 top-2 rounded-sm p-1 text-ink-dim hover:text-ink', focusRing.pseudo.tight],
    anchor: '',
  },
  variants: {
    /** 是否显示内容边框。 */
    border: {
      true: { content: 'border border-edge', arrowTip: ['border-edge', overlay.arrowTipBorder] },
      false: {},
    },
    /** 内容圆角。 */
    rounded: {
      none: { content: 'rounded-none' },
      xs: { content: 'rounded-xs' },
      sm: { content: 'rounded-sm' },
      md: { content: 'rounded-md' },
      lg: { content: 'rounded-lg' },
      xl: { content: 'rounded-xl' },
      full: { content: 'rounded-full' },
    },
  },
})
