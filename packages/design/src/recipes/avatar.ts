import { intent } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

/** Avatar / AvatarGroup.Count 共用的尺寸类映射。 */
export const avatarSizeClasses = {
  tiny: 'h-6 w-6 text-tiny',
  xs: 'h-7 w-7 text-tiny',
  sm: 'h-8 w-8 text-sm',
  md: 'h-9 w-9 text-sm',
  lg: 'h-10 w-10 text-base',
  xl: 'h-11 w-11 text-base',
  xl2: 'h-12 w-12 text-lg',
} as const

/** Avatar / AvatarGroup.Count 共用的圆角类映射。 */
export const avatarRoundedClasses = {
  none: 'rounded-none',
  sm: 'rounded-sm',
  md: 'rounded-md',
  lg: 'rounded-lg',
  xl: 'rounded-[0.875rem]',
  full: 'rounded-full',
} as const

export type AvatarVariantProps = VariantProps<typeof avatarRecipe>
export type AvatarParts = RecipeParts<typeof avatarRecipe>

export const avatarRecipe = tv({
  defaultVariants: {
    variant: 'subtle',
    intent: 'neutral',
    size: 'md',
    rounded: 'xl',
  },
  slots: {
    root: ['relative flex aspect-square shrink-0 grow-0 items-center justify-center overflow-clip select-none'],
    image: [
      'block h-full w-full transform-gpu object-cover transition-opacity',
      'data-[state=hidden]:opacity-0 data-[state=visible]:opacity-100',
      // hidden={false} 恒覆写 Ark 原生 hidden（保淡入淡出）：隐藏层必须让出命中
      'data-[state=hidden]:pointer-events-none',
    ],
    fallback: [
      'absolute inset-0 flex items-center justify-center overflow-clip leading-none',
      // 盒体视觉（底色/文字/边框）在 root 槽；本层只承载内容与状态切换
      'data-[state=hidden]:opacity-0 data-[state=visible]:opacity-100',
      // 同 image：隐藏层让出命中（a11y 移除由 React 层 aria-hidden 回写，CSS 做不到随状态翻转）
      'data-[state=hidden]:pointer-events-none',
    ],
  },
  variants: {
    // 有边框档自供宽度（preset 只有色无宽；slot 限定落 root）
    /** 样式变体，控制背景、边框与文字呈现。 */
    variant: {
      solid: {},
      subtle: {},
      outline: { root: 'border-2' },
      surface: { root: 'border-2' },
    },
    /** 语义意图，控制颜色方案。 */
    intent: {
      neutral: {},
      primary: {},
      info: {},
      success: {},
      warning: {},
      danger: {},
    },
    /** 尺寸，控制头像直径与字号。 */
    size: {
      tiny: { root: avatarSizeClasses.tiny },
      xs: { root: avatarSizeClasses.xs },
      sm: { root: avatarSizeClasses.sm },
      md: { root: avatarSizeClasses.md },
      lg: { root: avatarSizeClasses.lg },
      xl: { root: avatarSizeClasses.xl },
      xl2: { root: avatarSizeClasses.xl2 },
    },
    /** 圆角，控制头像轮廓的圆润程度。 */
    rounded: {
      none: { root: avatarRoundedClasses.none },
      sm: { root: avatarRoundedClasses.sm },
      md: { root: avatarRoundedClasses.md },
      lg: { root: avatarRoundedClasses.lg },
      xl: { root: avatarRoundedClasses.xl },
      full: { root: avatarRoundedClasses.full },
    },
  },
  // root 色系：variant × intent 全量展开（色值单一来源 presets；盒体视觉归 root）
  compoundVariants: [
    { variant: 'solid', intent: 'neutral', class: { root: intent.solid.neutral } },
    { variant: 'solid', intent: 'primary', class: { root: intent.solid.primary } },
    { variant: 'solid', intent: 'info', class: { root: intent.solid.info } },
    { variant: 'solid', intent: 'success', class: { root: intent.solid.success } },
    { variant: 'solid', intent: 'warning', class: { root: intent.solid.warning } },
    { variant: 'solid', intent: 'danger', class: { root: intent.solid.danger } },

    { variant: 'subtle', intent: 'neutral', class: { root: intent.subtle.neutral } },
    { variant: 'subtle', intent: 'primary', class: { root: intent.subtle.primary } },
    { variant: 'subtle', intent: 'info', class: { root: intent.subtle.info } },
    { variant: 'subtle', intent: 'success', class: { root: intent.subtle.success } },
    { variant: 'subtle', intent: 'warning', class: { root: intent.subtle.warning } },
    { variant: 'subtle', intent: 'danger', class: { root: intent.subtle.danger } },

    { variant: 'outline', intent: 'neutral', class: { root: intent.outline.neutral } },
    { variant: 'outline', intent: 'primary', class: { root: intent.outline.primary } },
    { variant: 'outline', intent: 'info', class: { root: intent.outline.info } },
    { variant: 'outline', intent: 'success', class: { root: intent.outline.success } },
    { variant: 'outline', intent: 'warning', class: { root: intent.outline.warning } },
    { variant: 'outline', intent: 'danger', class: { root: intent.outline.danger } },

    { variant: 'surface', intent: 'neutral', class: { root: intent.surface.neutral } },
    { variant: 'surface', intent: 'primary', class: { root: intent.surface.primary } },
    { variant: 'surface', intent: 'info', class: { root: intent.surface.info } },
    { variant: 'surface', intent: 'success', class: { root: intent.surface.success } },
    { variant: 'surface', intent: 'warning', class: { root: intent.surface.warning } },
    { variant: 'surface', intent: 'danger', class: { root: intent.surface.danger } },
  ],
})
