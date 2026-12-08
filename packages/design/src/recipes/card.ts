import { focusRing } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type CardVariantProps = VariantProps<typeof cardRecipe>
export type CardParts = RecipeParts<typeof cardRecipe>

export const cardRecipe = tv({
  defaultVariants: { elevation: 'md', variant: 'solid', interactive: false, overlay: false },
  slots: {
    root: 'relative overflow-hidden rounded-xl',
    header: 'px-4 py-3',
    title: 'text-lg leading-tight font-semibold text-ink',
    description: 'text-sm text-ink-dim not-first:mt-1.5',
    body: 'p-4 py-3',
    footer: 'px-4 py-3',
    media: 'm-0 w-full overflow-hidden',
  },
  variants: {
    /** 阴影层次，控制卡片的投影深度。 */
    elevation: {
      none: { root: 'shadow-none' },
      sm: { root: 'shadow-sm' },
      md: { root: 'shadow-md' },
      lg: { root: 'shadow-lg' },
    },
    /** 样式变体，控制背景与边框的组合。 */
    variant: {
      solid: { root: 'bg-surface' },
      outline: { root: 'border border-seam bg-canvas' },
      ghost: { root: 'bg-transparent' },
    },
    /** 是否可交互；开启后显示指针光标、悬停阴影与聚焦环。 */
    interactive: {
      true: {
        root: ['cursor-pointer transition-shadow', focusRing.pseudo.default],
      },
      false: {},
    },
    /** 是否将媒体区铺满卡片作为背景。 */
    overlay: {
      true: { media: 'absolute inset-0' },
      false: {},
    },
  },
  compoundVariants: [
    // interactive 时 hover 阴影升一档（none→sm→base→md→lg→lg）
    { interactive: true, elevation: 'none', class: { root: 'hover:shadow-sm' } },
    { interactive: true, elevation: 'sm', class: { root: 'hover:shadow-md' } },
    { interactive: true, elevation: 'md', class: { root: 'hover:shadow-lg' } },
    { interactive: true, elevation: 'lg', class: { root: 'hover:shadow-xl' } },
  ],
})
