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
    anchor: 'relative inline-flex h-fit shrink-0 [--badge-offset:10%]',
    content: [
      'pointer-events-none z-1 overflow-hidden whitespace-nowrap select-none',
      'flex items-center justify-center rounded-full',
      'origin-center scale-0 transform-gpu opacity-0 transition-all',
      'data-[visible=true]:scale-100 data-[visible=true]:opacity-100',
    ],
  },
  variants: {
    /**
     * 外观变体，控制背景、边框与文字呈现。
     */
    variant: {
      solid: '',
      subtle: '',
      // 有边框档自供宽度（preset 只有色无宽；slot 限定落 content）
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
     * 尺寸，控制字号与内边距。
     */
    size: {
      sm: { content: 'px-1 text-tiny' },
      md: { content: 'px-1 text-xs' },
      lg: { content: 'px-1 text-sm' },
    },
    /**
     * 是否显示为小圆点。
     */
    dot: {
      true: '',
      false: { content: 'leading-none' },
    },
    /**
     * 徽标相对锚点的位置。
     */
    placement: {
      inline: {},
      'top-start': {
        content: ['absolute inset-s-(--badge-offset) top-(--badge-offset)', '-translate-x-1/2 -translate-y-1/2'],
      },
      'top-end': {
        content: ['absolute inset-e-(--badge-offset) top-(--badge-offset)', 'translate-x-1/2 -translate-y-1/2'],
      },
      'bottom-start': {
        content: ['absolute inset-s-(--badge-offset) bottom-(--badge-offset)', '-translate-x-1/2 translate-y-1/2'],
      },
      'bottom-end': {
        content: ['absolute inset-e-(--badge-offset) bottom-(--badge-offset)', 'translate-x-1/2 translate-y-1/2'],
      },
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

    // dot 尺寸（小圆点，无 padding）
    { dot: true, size: 'sm', class: { content: 'size-2.5 p-0' } },
    { dot: true, size: 'md', class: { content: 'size-3 p-0' } },
    { dot: true, size: 'lg', class: { content: 'size-3.5 p-0' } },

    // 非 dot 最小尺寸（保证徽标最小可视范围）
    { dot: false, size: 'sm', class: { content: 'min-h-4 min-w-4' } },
    { dot: false, size: 'md', class: { content: 'min-h-5 min-w-5' } },
    { dot: false, size: 'lg', class: { content: 'min-h-6 min-w-6' } },
  ],
})
