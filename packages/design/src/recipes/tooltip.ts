import { focusRing, motion, overlay } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type TooltipVariantProps = VariantProps<typeof tooltipRecipe>
export type TooltipParts = RecipeParts<typeof tooltipRecipe>

export const tooltipRecipe = tv({
  defaultVariants: { variant: 'surface', intent: 'neutral', rounded: 'md' },
  slots: {
    root: '',
    // trigger 是包裹层（键盘焦点落在内层可聚焦内容上，由内容自带焦点态表达），不画环
    trigger: '',
    triggerWrapper: ['inline-block', focusRing.wrapper.default],
    arrow: overlay.arrowSize,
    arrowTip: overlay.arrowBackground,
    content: [
      'relative z-tooltip bg-surface px-3 py-1 text-sm text-ink shadow-md',
      '[--animation-duration:var(--duration-fast)]',
      overlay.transformOrigin,
      motion.open.fade,
      motion.open.zoom,
      motion.closed.fade,
    ],
    positioner: '',
  },
  variants: {
    /** 提示外观，控制背景、边框与文字的视觉组合。 */
    variant: {
      solid: {},
      subtle: {},
      outline: { content: 'border', arrowTip: overlay.arrowTipBorder },
      surface: { content: 'border', arrowTip: overlay.arrowTipBorder },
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
    /** 内容圆角。 */
    rounded: {
      none: { content: 'rounded-none' },
      xs: { content: 'rounded-xs' },
      sm: { content: 'rounded-sm' },
      md: { content: 'rounded-md' },
      lg: { content: 'rounded-xl' },
      full: { content: 'rounded-full' },
    },
  },
  compoundVariants: [
    { variant: 'subtle', intent: 'neutral', class: { content: 'bg-ui-hover text-ink-dim', arrow: 'text-ui-hover' } },
    {
      variant: 'subtle',
      intent: 'primary',
      class: { content: 'bg-primary-ui-hover text-primary-ink-dim', arrow: 'text-primary-ui-hover' },
    },
    {
      variant: 'subtle',
      intent: 'info',
      class: { content: 'bg-info-ui-hover text-info-ink-dim', arrow: 'text-info-ui-hover' },
    },
    {
      variant: 'subtle',
      intent: 'success',
      class: { content: 'bg-success-ui-hover text-success-ink-dim', arrow: 'text-success-ui-hover' },
    },
    {
      variant: 'subtle',
      intent: 'warning',
      class: { content: 'bg-warning-ui-hover text-warning-ink-dim', arrow: 'text-warning-ui-hover' },
    },
    {
      variant: 'subtle',
      intent: 'danger',
      class: { content: 'bg-danger-ui-hover text-danger-ink-dim', arrow: 'text-danger-ui-hover' },
    },

    { variant: 'solid', intent: 'neutral', class: { content: 'bg-neutral text-on-neutral', arrow: 'text-neutral' } },
    { variant: 'solid', intent: 'primary', class: { content: 'bg-primary text-on-primary', arrow: 'text-primary' } },
    { variant: 'solid', intent: 'info', class: { content: 'bg-info text-on-info', arrow: 'text-info' } },
    { variant: 'solid', intent: 'success', class: { content: 'bg-success text-on-success', arrow: 'text-success' } },
    { variant: 'solid', intent: 'warning', class: { content: 'bg-warning text-on-warning', arrow: 'text-warning' } },
    { variant: 'solid', intent: 'danger', class: { content: 'bg-danger text-on-danger', arrow: 'text-danger' } },

    {
      variant: 'outline',
      intent: 'neutral',
      class: { content: 'border-seam bg-canvas text-ink-dim', arrow: 'text-canvas', arrowTip: 'border-seam' },
    },
    {
      variant: 'outline',
      intent: 'primary',
      class: {
        content: 'border-primary-seam bg-primary-canvas text-primary-ink-dim',
        arrow: 'text-primary-canvas',
        arrowTip: 'border-primary-seam',
      },
    },
    {
      variant: 'outline',
      intent: 'info',
      class: {
        content: 'border-info-seam bg-info-canvas text-info-ink-dim',
        arrow: 'text-info-canvas',
        arrowTip: 'border-info-seam',
      },
    },
    {
      variant: 'outline',
      intent: 'success',
      class: {
        content: 'border-success-seam bg-success-canvas text-success-ink-dim',
        arrow: 'text-success-canvas',
        arrowTip: 'border-success-seam',
      },
    },
    {
      variant: 'outline',
      intent: 'warning',
      class: {
        content: 'border-warning-seam bg-warning-canvas text-warning-ink-dim',
        arrow: 'text-warning-canvas',
        arrowTip: 'border-warning-seam',
      },
    },
    {
      variant: 'outline',
      intent: 'danger',
      class: {
        content: 'border-danger-seam bg-danger-canvas text-danger-ink-dim',
        arrow: 'text-danger-canvas',
        arrowTip: 'border-danger-seam',
      },
    },

    {
      variant: 'surface',
      intent: 'neutral',
      class: { content: 'border-seam bg-ui-hover text-ink-dim', arrow: 'text-ui-hover', arrowTip: 'border-seam' },
    },
    {
      variant: 'surface',
      intent: 'primary',
      class: {
        content: 'border-primary-seam bg-primary-ui-hover text-primary-ink-dim',
        arrow: 'text-primary-ui-hover',
        arrowTip: 'border-primary-seam',
      },
    },
    {
      variant: 'surface',
      intent: 'info',
      class: {
        content: 'border-info-seam bg-info-ui-hover text-info-ink-dim',
        arrow: 'text-info-ui-hover',
        arrowTip: 'border-info-seam',
      },
    },
    {
      variant: 'surface',
      intent: 'success',
      class: {
        content: 'border-success-seam bg-success-ui-hover text-success-ink-dim',
        arrow: 'text-success-ui-hover',
        arrowTip: 'border-success-seam',
      },
    },
    {
      variant: 'surface',
      intent: 'warning',
      class: {
        content: 'border-warning-seam bg-warning-ui-hover text-warning-ink-dim',
        arrow: 'text-warning-ui-hover',
        arrowTip: 'border-warning-seam',
      },
    },
    {
      variant: 'surface',
      intent: 'danger',
      class: {
        content: 'border-danger-seam bg-danger-ui-hover text-danger-ink-dim',
        arrow: 'text-danger-ui-hover',
        arrowTip: 'border-danger-seam',
      },
    },
  ],
})
