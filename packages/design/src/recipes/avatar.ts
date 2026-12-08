import { focusRing, intent } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type AvatarVariantProps = VariantProps<typeof avatarRecipe>
export type AvatarParts = RecipeParts<typeof avatarRecipe>

export const avatarRecipe = tv({
  defaultVariants: { variant: 'subtle', intent: 'neutral', rounded: 'xl', size: 'md' },
  slots: {
    root: [
      'relative flex aspect-square shrink-0 grow-0 items-center justify-center overflow-clip select-none',
      // 分隔线色缺省（叠排缝；跟随容器背景，避免突兀）——覆写通道 --avatar-separator-color 自任意祖先继承
      '[--avatar-separator-color-default:var(--color-canvas)]',
      // 可点击形态（GroupCount asChild button）键盘可见焦点；纯展示头像永不触发，零成本
      focusRing.pseudo.default,
    ],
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
    /**
     * 叠排容器。职责：横向排布 + 子件间距（size 档位变量）+ 组内「缝」。
     *
     * 缝 = 对每个 avatar root 叠加 ring（GroupCount 的 data-part 同为 root，自动命中）；
     * 与子件自身的 border 解耦；ring 为 box-shadow 不占布局。
     * 色走分隔线变量链（--avatar-separator-color → -default，缺省跟随容器背景）。
     * 间距走逻辑属性（margin-inline-end，RTL 自动镜像），档位值由 size 变体给。
     * `group/avatar-group` 为组标记：其他槽可用 `group-avatar-group:*` 书写组内特化外观。
     */
    group: [
      'group/avatar-group flex w-fit items-center',
      '*:data-[scope=avatar]:data-[part=root]:ring-2',
      '*:data-[scope=avatar]:data-[part=root]:ring-(--avatar-separator-color,var(--avatar-separator-color-default))',
      '*:data-[scope=avatar]:data-[part=root]:not-last:me-(--avatar-group-overlap)',
    ],
  },
  variants: {
    /** 样式变体，控制背景、边框与文字呈现。 */
    variant: {
      solid: '',
      subtle: '',
      // 有边框档自供宽度（preset 只有色无宽；slot 限定落 root）
      outline: { root: 'border-2' },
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
    /** 尺寸，控制头像直径与组内重叠量。 */
    size: {
      tiny: { root: 'h-6 w-6 text-tiny', group: '[--avatar-group-overlap:--spacing(-1)]' },
      xs: { root: 'h-7 w-7 text-tiny', group: '[--avatar-group-overlap:--spacing(-1.5)]' },
      sm: { root: 'h-8 w-8 text-sm', group: '[--avatar-group-overlap:--spacing(-2)]' },
      md: { root: 'h-9 w-9 text-sm', group: '[--avatar-group-overlap:--spacing(-2.5)]' },
      lg: { root: 'h-10 w-10 text-base', group: '[--avatar-group-overlap:--spacing(-3)]' },
      xl: { root: 'h-11 w-11 text-base', group: '[--avatar-group-overlap:--spacing(-3.5)]' },
      xl2: { root: 'h-12 w-12 text-lg', group: '[--avatar-group-overlap:--spacing(-4)]' },
    },
    /** 圆角，控制头像轮廓的圆润程度。 */
    rounded: {
      none: { root: 'rounded-none' },
      sm: { root: 'rounded-sm' },
      md: { root: 'rounded-md' },
      lg: { root: 'rounded-lg' },
      xl: { root: 'rounded-[0.875rem]' },
      full: { root: 'rounded-full' },
    },
  },
  compoundVariants: [
    // root 色系：variant × intent 全量展开（色值单一来源 presets；盒体视觉归 root）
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
