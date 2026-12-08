import { focusRing, intent } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type SwitchVariantProps = VariantProps<typeof switchRecipe>
export type SwitchParts = RecipeParts<typeof switchRecipe>

export const switchRecipe = tv({
  defaultVariants: { intent: 'primary', size: 'md' },
  slots: {
    root: ['relative inline-flex w-fit cursor-pointer items-center gap-2', 'disabled:dimmed'],
    control: [
      'relative inline-flex shrink-0 items-center justify-start overflow-hidden',
      'rounded-full',
      focusRing.data.default,
      'transition-colors',
      'bg-seam',
    ],
    thumb: [
      'absolute inset-s-1 top-1 z-1 overflow-hidden',
      'flex items-center justify-center',
      'rounded-full bg-white-a11 text-ink shadow-black-a9',
      'data-[state=checked]:shadow',
      'pointer-events-none transition-[translate,box-shadow]',
    ],
    label: 'flex items-center whitespace-nowrap',
  },
  variants: {
    /** 开关语义意图，控制选中态颜色。 */
    intent: {
      neutral: { control: intent.checked.neutral },
      primary: { control: intent.checked.primary },
      info: { control: intent.checked.info },
      success: { control: intent.checked.success },
      warning: { control: intent.checked.warning },
      danger: { control: intent.checked.danger },
    },
    /** 开关尺寸，控制轨道、滑块与文字大小。 */
    size: {
      sm: {
        root: 'h-8',
        control: 'h-6 w-10',
        thumb: 'size-4 text-xs data-[state=checked]:translate-x-4',
      },
      md: {
        root: 'h-9',
        control: 'h-7 w-12',
        thumb: 'size-5 text-sm data-[state=checked]:translate-x-5',
      },
      lg: {
        root: 'h-10',
        control: 'h-8 w-14',
        thumb: 'size-6 text-base data-[state=checked]:translate-x-6',
      },
    },
  },
})
