import { intent } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import { avatarRoundedClasses, avatarSizeClasses } from './avatar.ts'
import type { RecipeParts } from './types.ts'

export type AvatarGroupVariantProps = VariantProps<typeof avatarGroupRecipe>
export type AvatarGroupParts = RecipeParts<typeof avatarGroupRecipe>

export const avatarGroupRecipe = tv({
  defaultVariants: {
    variant: 'subtle',
    intent: 'neutral',
    size: 'md',
    rounded: 'xl',
    overlap: 'md',
    seam: 'md',
    stackOrder: 'lastOnTop',
  },
  slots: {
    root: [
      'flex w-fit items-center gap-1',
      '*:not-last:me-(--avatar-group-overlap)',
      '*:ring-(--avatar-group-seam-color,var(--color-canvas))',
    ],
    count: [
      'relative flex aspect-square shrink-0 grow-0 items-center justify-center overflow-clip select-none',
      'leading-none',
    ],
  },
  variants: {
    // 有边框档自供宽度（preset 只有色无宽；slot 限定落 count）
    /** 样式变体，控制底色、边框与文字呈现。 */
    variant: {
      solid: {},
      subtle: {},
      outline: { count: 'border-2' },
      surface: { count: 'border-2' },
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
    /** 尺寸，控制头像与计数件的直径与字号。 */
    size: {
      tiny: { count: avatarSizeClasses.tiny },
      xs: { count: avatarSizeClasses.xs },
      sm: { count: avatarSizeClasses.sm },
      md: { count: avatarSizeClasses.md },
      lg: { count: avatarSizeClasses.lg },
      xl: { count: avatarSizeClasses.xl },
      xl2: { count: avatarSizeClasses.xl2 },
    },
    /** 圆角，控制头像与计数件轮廓的圆润程度。 */
    rounded: {
      none: { count: avatarRoundedClasses.none },
      sm: { count: avatarRoundedClasses.sm },
      md: { count: avatarRoundedClasses.md },
      lg: { count: avatarRoundedClasses.lg },
      xl: { count: avatarRoundedClasses.xl },
      full: { count: avatarRoundedClasses.full },
    },
    /** 重叠量，控制相邻项目的叠排间距。 */
    overlap: {
      none: { root: '[--avatar-group-overlap:--spacing(0)]' },
      sm: { root: '[--avatar-group-overlap:--spacing(-1.5)]' },
      md: { root: '[--avatar-group-overlap:--spacing(-2.5)]' },
      lg: { root: '[--avatar-group-overlap:--spacing(-3.5)]' },
    },
    /** 缝宽，控制组内项目之间露出的背景缝宽度；none 关闭。 */
    seam: {
      none: { root: '*:ring-0' },
      sm: { root: '*:ring-2' },
      md: { root: '*:ring-3' },
      lg: { root: '*:ring-4' },
    },
    /** 层叠顺序，控制先出现还是后出现的项目在上层。 */
    stackOrder: {
      firstOnTop: {
        root: 'supports-[z-index:calc(sibling-count()-sibling-index())]:[:where(&)>:where(*)]:z-[calc(sibling-count()-sibling-index())]',
      },
      lastOnTop: {},
    },
  },
  compoundVariants: [
    // count 色系：variant × intent 全量展开（色值单一来源 presets；计数件视觉归 count）
    { variant: 'solid', intent: 'neutral', class: { count: intent.solid.neutral } },
    { variant: 'solid', intent: 'primary', class: { count: intent.solid.primary } },
    { variant: 'solid', intent: 'info', class: { count: intent.solid.info } },
    { variant: 'solid', intent: 'success', class: { count: intent.solid.success } },
    { variant: 'solid', intent: 'warning', class: { count: intent.solid.warning } },
    { variant: 'solid', intent: 'danger', class: { count: intent.solid.danger } },

    { variant: 'subtle', intent: 'neutral', class: { count: intent.subtle.neutral } },
    { variant: 'subtle', intent: 'primary', class: { count: intent.subtle.primary } },
    { variant: 'subtle', intent: 'info', class: { count: intent.subtle.info } },
    { variant: 'subtle', intent: 'success', class: { count: intent.subtle.success } },
    { variant: 'subtle', intent: 'warning', class: { count: intent.subtle.warning } },
    { variant: 'subtle', intent: 'danger', class: { count: intent.subtle.danger } },

    { variant: 'outline', intent: 'neutral', class: { count: intent.outline.neutral } },
    { variant: 'outline', intent: 'primary', class: { count: intent.outline.primary } },
    { variant: 'outline', intent: 'info', class: { count: intent.outline.info } },
    { variant: 'outline', intent: 'success', class: { count: intent.outline.success } },
    { variant: 'outline', intent: 'warning', class: { count: intent.outline.warning } },
    { variant: 'outline', intent: 'danger', class: { count: intent.outline.danger } },

    { variant: 'surface', intent: 'neutral', class: { count: intent.surface.neutral } },
    { variant: 'surface', intent: 'primary', class: { count: intent.surface.primary } },
    { variant: 'surface', intent: 'info', class: { count: intent.surface.info } },
    { variant: 'surface', intent: 'success', class: { count: intent.surface.success } },
    { variant: 'surface', intent: 'warning', class: { count: intent.surface.warning } },
    { variant: 'surface', intent: 'danger', class: { count: intent.surface.danger } },
  ],
})
