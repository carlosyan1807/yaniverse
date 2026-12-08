import { focusRing, intent } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'

export type ToastVariantProps = VariantProps<typeof toastRecipe>
export type ToastParts = keyof ReturnType<typeof toastRecipe>

/**
 * ark-ui Toast 的视觉 recipe。
 *
 * - `root` 承载视觉样式（宽度/内边距/边框/阴影）与结构/进出场动画
 *   （translate / scale / opacity / height / z-index）。动画依赖 zag 注入的
 *   CSS 变量，通过 Tailwind v4 变量语法直接映射到独立变换属性。
 * - 形态四档与 badge/callout 同构（solid / subtle / outline / surface，无 ghost——
 *   浮层需要底色兜底可读性）；solid 为实底 + 反色系，槽级文字色随 intent 覆盖。
 * - `accent` 即 root 单边加宽（callout 同构，border 即圆角弧线，无需额外装饰节点）；
 *   颜色由下方 compound 落整边（edge 系，与 preset 同组，twMerge 留后者）。
 *   `bottom` 档与 progress 同处底部（边框外圈 + 进度内条上下相邻，不重叠），
 *   双开时底部偏厚，接受。
 * - `progress` 为自定义槽（非 ark anatomy，进度条由调用方可选拼装），
 *   实例时长由调用方内联 `animation-duration` 覆盖，此处的
 *   `animate-shrink-x` 提供关键帧与默认时长。
 */
export const toastRecipe = tv({
  defaultVariants: { variant: 'subtle', intent: 'neutral', accent: 'none' },
  slots: {
    root: [
      // 视觉
      'relative flex w-80 items-start gap-2.5 overflow-hidden rounded-lg p-3 shadow-lg',
      // 结构 / 动画（zag 注入的 CSS 变量）
      'translate-x-(--x) translate-y-(--y)',
      'scale-(--scale)',
      'z-[calc(var(--z-index-toast)+var(--z-index,0))]',
      'h-(--height)',
      'opacity-(--opacity)',
      'will-change-[translate,opacity,scale]',
      // 过渡
      'transition-[translate,scale,opacity,height]',
      'ease-out-slow',
      'data-[state=closed]:ease-out',
      // 移动端铺满
      'max-sm:max-w-[calc(100vw-var(--gap)*2)]',
      focusRing.pseudo.default,
    ],
    indicator: 'mt-0.5 shrink-0',
    title: 'leading-5 font-medium text-ink',
    description: 'text-sm leading-5 wrap-break-word text-ink-dim',
    actionTrigger: [
      'inline-flex h-7 shrink-0 items-center rounded-md px-2 text-sm font-medium transition-opacity',
      // 'hover:opacity-80 focus-visible:outline-2 focus-visible:outline-edge-hover',
      focusRing.pseudo.default,
    ],
    closeTrigger: [
      'absolute inset-e-1.5 top-1.5 flex size-6 shrink-0 items-center justify-center rounded-full transition-colors',
      // 'text-neutral-a hover:text-ink',
      focusRing.pseudo.tight,
    ],
    progress: 'absolute inset-x-0 bottom-0 h-1 origin-left animate-shrink-x rounded-full',
  },
  variants: {
    /** 外观形态，控制底色、描边与前景色组合。 */
    variant: {
      solid: '',
      subtle: '',
      // 有边框档自供宽度（preset 只有色无宽；slot 限定落 root）
      outline: { root: 'border' },
      surface: { root: 'border' },
    },
    // accent 按 root 的 p-3 换算：6px 单边框（描边侧补到 18px；
    // callout 基准 p 不同，宽度不同构，形态同构）
    /** 装饰边方位，在根节点单边加宽并着色。 */
    accent: {
      none: {},
      start: { root: 'border-s-3 ps-4.5' },
      end: { root: 'border-e-3 pe-4.5' },
      top: { root: 'border-t-3 pt-4.5' },
      bottom: { root: 'border-b-3 pb-4.5' },
    },
    /** 语义意图，控制动作按钮、进度条与形态配色。 */
    intent: {
      neutral: { actionTrigger: 'text-ink', progress: 'bg-edge' },
      info: { actionTrigger: 'text-info', progress: 'bg-info-edge' },
      success: { actionTrigger: 'text-success', progress: 'bg-success-edge' },
      warning: { actionTrigger: 'text-warning', progress: 'bg-warning-edge' },
      danger: { actionTrigger: 'text-danger', progress: 'bg-danger-edge' },
    },
  },
  compoundVariants: [
    // solid：实底 + 反色系；title/description/iconWrapper/actionTrigger/closeTrigger/progress
    // 随 intent 覆盖为 on-<role> 系（深底可读），description 用 <role>-ink 弱化层级
    { variant: 'solid', intent: 'neutral', class: { root: intent.solid.neutral, description: 'text-ink' } },
    { variant: 'solid', intent: 'info', class: { root: intent.solid.info, description: 'text-info-ink' } },
    { variant: 'solid', intent: 'success', class: { root: intent.solid.success, description: 'text-success-ink' } },
    { variant: 'solid', intent: 'warning', class: { root: intent.solid.warning, description: 'text-warning-ink' } },
    { variant: 'solid', intent: 'danger', class: { root: intent.solid.danger, description: 'text-danger-ink' } },

    // subtle：柔和底色（presets.subtle 的 *-ui 三阶不透明底，描边保持透明占位）
    { variant: 'subtle', intent: 'neutral', class: { root: intent.subtle.neutral } },
    { variant: 'subtle', intent: 'info', class: { root: intent.subtle.info } },
    { variant: 'subtle', intent: 'success', class: { root: intent.subtle.success } },
    { variant: 'subtle', intent: 'warning', class: { root: intent.subtle.warning } },
    { variant: 'subtle', intent: 'danger', class: { root: intent.subtle.danger } },

    // outline：同色描边 + canvas 最淡底（presets.outline，透明补丁已上移）
    { variant: 'outline', intent: 'neutral', class: { root: intent.outline.neutral } },
    { variant: 'outline', intent: 'info', class: { root: intent.outline.info } },
    { variant: 'outline', intent: 'success', class: { root: intent.outline.success } },
    { variant: 'outline', intent: 'warning', class: { root: intent.outline.warning } },
    { variant: 'outline', intent: 'danger', class: { root: intent.outline.danger } },

    // surface：subtle 底 + 同色描边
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

    // 实色底上意图色边不可见，改走白色系;实色底进度条同步白色系（callout 同构思路；progress 非边框，无方位区分）
    {
      variant: 'solid',
      accent: ['start', 'end', 'top', 'bottom'],
      class: { root: 'border-white-a8', progress: 'bg-white-a6' },
    },
  ],
})
