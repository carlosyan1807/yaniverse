import { focusRing, motion, overlay } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type ColorPickerVariantProps = VariantProps<typeof colorPickerRecipe>
export type ColorPickerParts = RecipeParts<typeof colorPickerRecipe>

export const colorPickerRecipe = tv({
  defaultVariants: {},
  slots: {
    root: 'flex flex-col gap-1',
    label: 'text-sm font-medium text-ink',
    control: 'flex items-center gap-2',
    trigger: ['h-8 w-8 rounded-md border border-edge', focusRing.pseudo.tight],
    // positioner 的 z-index 由 zag 以 inline 注入（`z-index: var(--z-index)`），recipe 不写
    positioner: '',
    content: [
      overlay.zContent,
      'flex w-56 flex-col gap-3 rounded-md border border-edge bg-surface p-3 shadow-md outline-none',
      motion.open.fade,
      motion.closed.fade,
    ],
    area: 'relative h-32 w-full rounded-md',
    areaBackground: 'h-full w-full rounded-md',
    areaThumb: ['h-3 w-3 rounded-full border-2 border-white shadow', focusRing.pseudo.tight],
    channelSlider: 'relative h-3 w-full rounded-full',
    channelSliderLabel: 'text-xs text-ink-dim',
    channelSliderTrack: 'h-full w-full rounded-full',
    channelSliderThumb: ['h-3 w-3 rounded-full border-2 border-white shadow', focusRing.pseudo.tight],
    channelSliderValueText: 'text-xs text-ink-dim',
    channelInput: 'w-14 rounded-md border border-edge bg-surface px-2 py-1 text-ink',
    swatchGroup: 'flex flex-wrap gap-1',
    swatch: 'h-6 w-6 rounded-md border border-edge',
    swatchIndicator: 'text-white',
    swatchTrigger: ['rounded-md', focusRing.pseudo.tight],
    valueSwatch: 'h-6 w-6 rounded-md border border-edge',
    valueText: 'text-sm text-ink',
    formatSelect: 'rounded-md border border-edge bg-surface px-2 py-1 text-ink',
    formatTrigger: ['rounded-md border border-edge px-2 py-1 text-ink', focusRing.pseudo.default],
    eyeDropperTrigger: ['rounded-md border border-edge p-1 text-ink-dim hover:text-ink', focusRing.pseudo.tight],
    transparencyGrid: 'rounded-md',
    view: '',
  },
  variants: {},
})
