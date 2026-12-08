import { focusRing, motion, overlay } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type DialogVariantProps = VariantProps<typeof dialogRecipe>
export type DialogParts = RecipeParts<typeof dialogRecipe>

export const dialogRecipe = tv({
  defaultVariants: {},
  slots: {
    root: '',
    trigger: focusRing.pseudo.default,
    backdrop: ['fixed inset-0 bg-black/40 backdrop-blur', overlay.zBackdrop, motion.open.fade, motion.closed.fade],
    positioner: ['fixed inset-0 flex items-center justify-center p-4', overlay.zPositioner],
    content: [
      'relative flex w-full max-w-md flex-col gap-3 rounded-lg border border-edge bg-surface p-6 shadow-lg outline-none',
      overlay.zContent,
      /* 小屏不溢出视口（positioner p-4 上下各留 1rem）；尺寸随内容平滑过渡
       * （interpolate-size 让 auto/fit-content 可插值，见 globals.css——
       * 尺寸恒定的实例无变化即无动画，零副作用） */
      'max-h-[calc(100dvh-2rem)] transition-[width,height]',
      overlay.transformOrigin,
      motion.open.fade,
      motion.open.zoom,
      motion.closed.fade,
      motion.closed.zoom,
    ],
    title: 'text-lg font-semibold text-ink',
    description: 'text-sm text-ink-dim',
    closeTrigger: ['absolute inset-e-3 top-3 rounded-sm p-1 text-ink-dim hover:text-ink', focusRing.pseudo.tight],
  },
  variants: {},
})
