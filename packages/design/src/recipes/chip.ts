import { focusRing, intent } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type ChipVariantProps = VariantProps<typeof chipRecipe>
export type ChipParts = RecipeParts<typeof chipRecipe>

export const chipRecipe = tv({
  defaultVariants: { variant: 'subtle', rounded: 'md', intent: 'neutral', size: 'md' },
  slots: {
    root: 'inline-flex w-fit shrink-0 items-center justify-between gap-0.5 font-medium whitespace-nowrap',
    label: 'select-none',
    closeTrigger: [
      'shrink-0 cursor-pointer rounded-full text-ink-dim-a transition-colors select-none hover:text-ink-a disabled:cursor-not-allowed',
      focusRing.pseudo.tight,
    ],
  },
  variants: {
    /** 样式变体，控制背景、边框与文字呈现。 */
    variant: {
      solid: '',
      subtle: '',
      // 有边框档自供宽度（preset 只有色无宽；slot 限定落 root）
      outline: { root: 'border-2' },
      ghost: '',
      surface: { root: 'border-2' },
    },
    /** 语义意图，控制颜色方案。 */
    intent: {
      neutral: '',
      primary: '',
      info: '',
      success: '',
      warning: '',
      danger: '',
    },
    /** 尺寸，控制高度、字号与内边距。 */
    size: {
      sm: { root: 'px-1.5 py-0.5 text-xs', label: 'px-1' },
      md: { root: 'px-2 py-0.5 text-sm', label: 'px-1.5' },
      lg: { root: 'px-2.5 py-1 text-sm', label: 'px-2' },
    },
    /** 圆角，控制标签边角的圆润程度。 */
    rounded: {
      none: { root: 'rounded-none' },
      sm: { root: 'rounded' },
      md: { root: 'rounded-md' },
      lg: { root: 'rounded-lg' },
      full: { root: 'rounded-full' },
    },
  },
  compoundVariants: [
    { variant: 'solid', intent: 'neutral', class: { root: intent.solid.neutral } },
    { variant: 'solid', intent: 'primary', class: { root: intent.solid.primary } },
    { variant: 'solid', intent: 'info', class: { root: intent.solid.info } },
    { variant: 'solid', intent: 'success', class: { root: intent.solid.success } },
    { variant: 'solid', intent: 'warning', class: { root: intent.solid.warning } },
    { variant: 'solid', intent: 'danger', class: { root: intent.solid.danger } },

    { variant: 'outline', intent: 'neutral', class: { root: intent.outline.neutral } },
    { variant: 'outline', intent: 'primary', class: { root: intent.outline.primary } },
    { variant: 'outline', intent: 'info', class: { root: intent.outline.info } },
    { variant: 'outline', intent: 'success', class: { root: intent.outline.success } },
    { variant: 'outline', intent: 'warning', class: { root: intent.outline.warning } },
    { variant: 'outline', intent: 'danger', class: { root: intent.outline.danger } },

    { variant: 'subtle', intent: 'neutral', class: { root: intent.subtle.neutral } },
    { variant: 'subtle', intent: 'primary', class: { root: intent.subtle.primary } },
    { variant: 'subtle', intent: 'info', class: { root: intent.subtle.info } },
    { variant: 'subtle', intent: 'success', class: { root: intent.subtle.success } },
    { variant: 'subtle', intent: 'warning', class: { root: intent.subtle.warning } },
    { variant: 'subtle', intent: 'danger', class: { root: intent.subtle.danger } },

    { variant: 'surface', intent: 'neutral', class: { root: intent.surface.neutral } },
    { variant: 'surface', intent: 'primary', class: { root: intent.surface.primary } },
    { variant: 'surface', intent: 'info', class: { root: intent.surface.info } },
    { variant: 'surface', intent: 'success', class: { root: intent.surface.success } },
    { variant: 'surface', intent: 'warning', class: { root: intent.surface.warning } },
    { variant: 'surface', intent: 'danger', class: { root: intent.surface.danger } },

    { variant: 'ghost', intent: 'neutral', class: { root: intent.ghost.neutral } },
    { variant: 'ghost', intent: 'primary', class: { root: intent.ghost.primary } },
    { variant: 'ghost', intent: 'info', class: { root: intent.ghost.info } },
    { variant: 'ghost', intent: 'success', class: { root: intent.ghost.success } },
    { variant: 'ghost', intent: 'warning', class: { root: intent.ghost.warning } },
    { variant: 'ghost', intent: 'danger', class: { root: intent.ghost.danger } },
  ],
})
