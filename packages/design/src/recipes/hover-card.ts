import { motion, overlay } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type HoverCardVariantProps = VariantProps<typeof hoverCardRecipe>
export type HoverCardParts = RecipeParts<typeof hoverCardRecipe>

export const hoverCardRecipe = tv({
  defaultVariants: { border: true },
  slots: {
    root: '',
    // trigger 是包裹层（键盘焦点落在内层可聚焦内容上，由内容自带焦点态表达），不画环
    trigger: '',
    positioner: '',
    content: [
      'rounded-md bg-surface p-3 shadow-md outline-none',
      overlay.zContent,
      overlay.transformOrigin,
      motion.open.fade,
      motion.open.zoom,
      motion.closed.fade,
    ],
    arrow: ['text-surface', overlay.arrowSize],
    arrowTip: overlay.arrowBackground,
  },
  variants: {
    /** 是否显示内容边框。 */
    border: {
      true: { content: 'border border-edge', arrowTip: ['border-edge', overlay.arrowTipBorder] },
      false: {},
    },
  },
})
