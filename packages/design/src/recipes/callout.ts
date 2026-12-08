import { intent } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type CalloutVariantProps = VariantProps<typeof calloutRecipe>
export type CalloutParts = RecipeParts<typeof calloutRecipe>

export const calloutRecipe = tv({
  defaultVariants: { variant: 'surface', accent: 'none', intent: 'neutral', rounded: 'md' },
  slots: {
    root: [
      'grid grid-cols-[auto_1fr_auto]',
      'relative transition-colors',
      // 长手写 padding：供 accent 轴同组覆盖（ps-4.5 等），保证装饰边侧文字边距均匀
      'min-h-9 w-full ps-3 pe-3 pt-2 pb-2',
      '*:not-data-callout-content:not-data-callout-indicator:not-data-callout-actions:not-data-callout-title:not-data-callout-description:col-2',
    ],
    content: 'col-2 row-1 flex min-w-0 flex-1 flex-col items-start gap-2',
    title: 'font-medium',
    description: 'shrink text-sm break-all',
    indicator: 'col-1 row-1 me-3 mt-0.5 flex w-6 shrink-0 grow-0 items-center justify-center self-start',
    actions: 'col-3 row-1 ms-3 flex shrink-0 items-center justify-end gap-2 self-start',
  },
  variants: {
    /** 样式变体，控制背景与边框的组合。 */
    variant: {
      solid: '',
      subtle: '',
      // 有边框档自供宽度（preset 只有色无宽；slot 限定落 root）
      outline: { root: 'border' },
      surface: { root: 'border' },
    },
    // accent 即 root 单边加宽（border 即圆角弧线，无需额外装饰节点）；
    // 颜色由下方 compound 落整边（与 preset 同组，twMerge 留后者；拐角单色最干净）
    /** 装饰边方位，在对应边缘加宽边框并着色。 */
    accent: {
      none: {},
      start: { root: 'border-s-3 ps-4.5' },
      end: { root: 'border-e-3 pe-4.5' },
      top: { root: 'border-t-3 pt-3.5' },
      bottom: { root: 'border-b-3 pb-3.5' },
    },
    /** 语义意图，控制标题、描述与装饰边的颜色。 */
    intent: {
      neutral: { title: 'text-ink', description: 'text-ink-dim' },
      info: { title: 'text-info-ink-dim', description: 'text-info-ink' },
      success: { title: 'text-success-ink-dim', description: 'text-success-ink' },
      warning: { title: 'text-warning-ink-dim', description: 'text-warning-ink' },
      danger: { title: 'text-danger-ink-dim', description: 'text-danger-ink' },
    },
    /** 圆角，控制容器的轮廓圆润程度。 */
    rounded: {
      none: { root: 'rounded-none' },
      sm: { root: 'rounded-md' },
      md: { root: 'rounded-lg' },
      lg: { root: 'rounded-xl' },
    },
  },
  compoundVariants: [
    { variant: 'subtle', intent: 'neutral', class: { root: [intent.subtle.neutral] } },
    { variant: 'subtle', intent: 'info', class: { root: [intent.subtle.info] } },
    { variant: 'subtle', intent: 'success', class: { root: [intent.subtle.success] } },
    { variant: 'subtle', intent: 'warning', class: { root: [intent.subtle.warning] } },
    { variant: 'subtle', intent: 'danger', class: { root: [intent.subtle.danger] } },

    {
      variant: 'solid',
      intent: 'neutral',
      class: { root: [intent.solid.neutral], title: 'text-on-neutral', description: 'text-ink' },
    },
    {
      variant: 'solid',
      intent: 'info',
      class: { root: [intent.solid.info], title: 'text-on-info', description: 'text-info-ink' },
    },
    {
      variant: 'solid',
      intent: 'success',
      class: { root: [intent.solid.success], title: 'text-on-success', description: 'text-success-ink' },
    },
    {
      variant: 'solid',
      intent: 'warning',
      class: { root: [intent.solid.warning], title: 'text-on-warning', description: 'text-warning-ink' },
    },
    {
      variant: 'solid',
      intent: 'danger',
      class: { root: [intent.solid.danger], title: 'text-on-danger', description: 'text-danger-ink' },
    },

    { variant: 'outline', intent: 'neutral', class: { root: intent.outline.neutral } },
    { variant: 'outline', intent: 'info', class: { root: intent.outline.info } },
    { variant: 'outline', intent: 'success', class: { root: intent.outline.success } },
    { variant: 'outline', intent: 'warning', class: { root: intent.outline.warning } },
    { variant: 'outline', intent: 'danger', class: { root: intent.outline.danger } },

    { variant: 'surface', intent: 'neutral', class: { root: intent.surface.neutral } },
    { variant: 'surface', intent: 'info', class: { root: intent.surface.info } },
    { variant: 'surface', intent: 'success', class: { root: intent.surface.success } },
    { variant: 'surface', intent: 'warning', class: { root: intent.surface.warning } },
    { variant: 'surface', intent: 'danger', class: { root: intent.surface.danger } },

    // 装饰边单边色（neutral 随文字 currentColor，其余意图纯色；单边类只覆盖装饰边，
    // 其余三边 seam 色由 preset 保留——side-specific 在 Tailwind 排序中后于全边色）
    { accent: 'start', intent: 'neutral', class: { root: 'border-s-neutral' } },
    { accent: 'start', intent: 'info', class: { root: 'border-s-info' } },
    { accent: 'start', intent: 'success', class: { root: 'border-s-success' } },
    { accent: 'start', intent: 'warning', class: { root: 'border-s-warning' } },
    { accent: 'start', intent: 'danger', class: { root: 'border-s-danger' } },

    { accent: 'end', intent: 'neutral', class: { root: 'border-e-neutral' } },
    { accent: 'end', intent: 'info', class: { root: 'border-e-info' } },
    { accent: 'end', intent: 'success', class: { root: 'border-e-success' } },
    { accent: 'end', intent: 'warning', class: { root: 'border-e-warning' } },
    { accent: 'end', intent: 'danger', class: { root: 'border-e-danger' } },

    { accent: 'top', intent: 'neutral', class: { root: 'border-t-neutral' } },
    { accent: 'top', intent: 'info', class: { root: 'border-t-info' } },
    { accent: 'top', intent: 'success', class: { root: 'border-t-success' } },
    { accent: 'top', intent: 'warning', class: { root: 'border-t-warning' } },
    { accent: 'top', intent: 'danger', class: { root: 'border-t-danger' } },

    { accent: 'bottom', intent: 'neutral', class: { root: 'border-b-neutral' } },
    { accent: 'bottom', intent: 'info', class: { root: 'border-b-info' } },
    { accent: 'bottom', intent: 'success', class: { root: 'border-b-success' } },
    { accent: 'bottom', intent: 'warning', class: { root: 'border-b-warning' } },
    { accent: 'bottom', intent: 'danger', class: { root: 'border-b-danger' } },

    // 实色底上意图色边不可见，改走白色系
    { variant: 'solid', accent: ['start', 'end', 'top', 'bottom'], class: { root: 'border-white-a7' } },
  ],
})
