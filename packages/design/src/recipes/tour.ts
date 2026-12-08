import { focusRing, motion, overlay } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type TourVariantProps = VariantProps<typeof tourRecipe>
export type TourParts = RecipeParts<typeof tourRecipe>

export const tourRecipe = tv({
  defaultVariants: {},
  slots: {
    root: '',
    backdrop: ['fixed inset-0 bg-black/40', overlay.zBackdrop],
    spotlight: 'rounded-md',
    // zag 以 `calc(var(--tour-layer) + var(--tour-z-index))` 计算 positioner 层级
    // （tour-layer 由 zag 按部件注入：backdrop 0 / spotlight 1 / positioner 2）；
    // --tour-z-index 是留给消费方的基座，缺失则整条 z-index 链失效（auto）
    positioner: ['[--tour-z-index:var(--z-index-overlay)]', overlay.zPositioner],
    content: [
      'flex max-w-sm flex-col gap-2 rounded-lg border border-edge bg-surface p-4 shadow-lg',
      overlay.zContent,
      overlay.transformOrigin,
      motion.open.fade,
      motion.open.zoom,
      motion.closed.fade,
      motion.closed.zoom,
    ],
    title: 'font-semibold text-ink',
    description: 'text-sm text-ink-dim',
    control: 'flex items-center justify-between',
    actions: 'flex items-center gap-2',
    actionTrigger: ['rounded-md bg-primary px-3 py-1.5 text-on-primary', focusRing.pseudo.default],
    progressText: 'text-sm text-ink-dim',
    arrow: ['text-surface', overlay.arrowSize, overlay.arrowBackground],
    arrowTip: ['border-edge', overlay.arrowTipBorder],
    closeTrigger: ['absolute inset-e-2 top-2 rounded-sm p-1 text-ink-dim hover:text-ink', focusRing.pseudo.tight],
  },
  variants: {},
})
