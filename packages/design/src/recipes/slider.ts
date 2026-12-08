import { focusRing } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type SliderVariantProps = VariantProps<typeof sliderRecipe>
export type SliderParts = RecipeParts<typeof sliderRecipe>

export const sliderRecipe = tv({
  defaultVariants: { intent: 'primary', size: 'md' },
  slots: {
    root: 'relative flex w-full items-center data-[orientation=vertical]:h-32 data-[orientation=vertical]:w-fit data-[orientation=vertical]:flex-col',
    label: 'text-sm text-ink-dim',
    control:
      'relative flex w-full items-center data-[orientation=vertical]:h-full data-[orientation=vertical]:w-fit data-[orientation=vertical]:flex-col',
    track: 'relative grow rounded-full bg-surface',
    range: 'rounded-full',
    thumb: [
      // 外观走 border（outline 只做焦点环，不兼职描边）
      'block size-4 cursor-grab rounded-full border border-edge bg-surface shadow active:cursor-grabbing',
      focusRing.pseudo.tight,
    ],
    marker: 'absolute size-2 -translate-x-1/2 rounded-full bg-edge',
    markerGroup: '',
    valueText: 'text-sm text-ink-dim',
    draggingIndicator: 'rounded bg-surface px-1.5 py-0.5 text-xs shadow',
  },
  variants: {
    /** 语义意图，控制已选区间颜色。 */
    intent: {
      neutral: { range: 'bg-edge' },
      primary: { range: 'bg-primary' },
      info: { range: 'bg-info' },
      success: { range: 'bg-success' },
      warning: { range: 'bg-warning' },
      danger: { range: 'bg-danger' },
    },
    /** 尺寸，控制轨道与控件高度。 */
    size: {
      sm: { track: 'h-1', control: 'h-1' },
      md: { track: 'h-1.5', control: 'h-1.5' },
      lg: { track: 'h-2', control: 'h-2' },
    },
  },
})
