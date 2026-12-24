import { intent } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type BadgeVariantProps = VariantProps<typeof badgeRecipe>
export type BadgeParts = RecipeParts<typeof badgeRecipe>
export const badgeRecipe = tv({
  defaultVariants: {
    variant: 'solid',
    intent: 'primary',
    size: 'md',
    dot: false,
    placement: 'top-end',
  },
  slots: {
    root: 'relative isolate inline-flex h-fit w-fit shrink-0',
    content: [
      'absolute overflow-hidden whitespace-nowrap select-none',
      'flex shrink-0 items-center justify-center rounded-full p-0.5',
      'origin-center scale-0 transform-gpu opacity-0 transition-[scale,opacity,translate]',
      'data-badge-visible:scale-100 data-badge-visible:opacity-100',
      'not-data-badge-visible:pointer-events-none',
    ],
  },
  variants: {
    /**
     * 外观变体，控制背景、边框与文字呈现。
     */
    variant: {
      solid: '',
      subtle: '',
      // `outline` / `surface` 的 `border` 由 `content` 槽自供（`preset` 只有颜色，不含宽度）
      outline: { content: 'border' },
      surface: { content: 'border' },
    },
    /**
     * 语义意图，控制颜色方案。
     */
    intent: {
      neutral: '',
      primary: '',
      info: '',
      success: '',
      warning: '',
      danger: '',
    },
    /**
     * 尺寸，控制字号、内边距与圆点大小。
     */
    size: {
      sm: { content: 'text-tiny' },
      md: { content: 'text-xs' },
      lg: { content: 'text-sm' },
    },

    /**
     * 徽章相对定位锚点的四角位置。
     */
    placement: {
      'top-start': {
        content: ['inset-s-0 top-0', '-translate-x-1/6 -translate-y-1/6 rtl:translate-x-1/6'],
      },
      'top-end': {
        content: ['inset-e-0 top-0', 'translate-x-1/6 -translate-y-1/6 rtl:-translate-x-1/6'],
      },
      'bottom-start': {
        content: ['inset-s-0 bottom-0', '-translate-x-1/6 translate-y-1/6 rtl:translate-x-1/6'],
      },
      'bottom-end': {
        content: ['inset-e-0 bottom-0', 'translate-x-1/6 translate-y-1/6 rtl:-translate-x-1/6'],
      },
    },
    /**
     * 是否强制显示为小圆点（隐藏文本内容，尺寸随 `size` 变化）。
     */
    dot: {
      true: { content: 'translate-0 p-0 rtl:translate-0' },
      false: { content: 'px-1 leading-none' },
    },
  },
  compoundVariants: [
    { variant: 'solid', intent: 'neutral', class: { content: intent.solid.neutral } },
    { variant: 'solid', intent: 'primary', class: { content: intent.solid.primary } },
    { variant: 'solid', intent: 'info', class: { content: intent.solid.info } },
    { variant: 'solid', intent: 'success', class: { content: intent.solid.success } },
    { variant: 'solid', intent: 'warning', class: { content: intent.solid.warning } },
    { variant: 'solid', intent: 'danger', class: { content: intent.solid.danger } },

    { variant: 'subtle', intent: 'neutral', class: { content: intent.subtle.neutral } },
    { variant: 'subtle', intent: 'primary', class: { content: intent.subtle.primary } },
    { variant: 'subtle', intent: 'info', class: { content: intent.subtle.info } },
    { variant: 'subtle', intent: 'success', class: { content: intent.subtle.success } },
    { variant: 'subtle', intent: 'warning', class: { content: intent.subtle.warning } },
    { variant: 'subtle', intent: 'danger', class: { content: intent.subtle.danger } },

    { variant: 'outline', intent: 'neutral', class: { content: intent.outline.neutral } },
    { variant: 'outline', intent: 'primary', class: { content: intent.outline.primary } },
    { variant: 'outline', intent: 'info', class: { content: intent.outline.info } },
    { variant: 'outline', intent: 'success', class: { content: intent.outline.success } },
    { variant: 'outline', intent: 'warning', class: { content: intent.outline.warning } },
    { variant: 'outline', intent: 'danger', class: { content: intent.outline.danger } },

    { variant: 'surface', intent: 'neutral', class: { content: intent.surface.neutral } },
    { variant: 'surface', intent: 'primary', class: { content: intent.surface.primary } },
    { variant: 'surface', intent: 'info', class: { content: intent.surface.info } },
    { variant: 'surface', intent: 'success', class: { content: intent.surface.success } },
    { variant: 'surface', intent: 'warning', class: { content: intent.surface.warning } },
    { variant: 'surface', intent: 'danger', class: { content: intent.surface.danger } },

    // `dot` 尺寸（小圆点，无 `padding`）
    { dot: true, size: 'sm', class: { content: 'size-2.5' } },
    { dot: true, size: 'md', class: { content: 'size-3' } },
    { dot: true, size: 'lg', class: { content: 'size-3.5' } },

    // 非 `dot` 最小尺寸（保证徽章最小可视范围）
    { dot: false, size: 'sm', class: { content: 'min-h-4 min-w-4' } },
    { dot: false, size: 'md', class: { content: 'min-h-5 min-w-5' } },
    { dot: false, size: 'lg', class: { content: 'min-h-6 min-w-6' } },
  ],
})
