import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type ProgressVariantProps = VariantProps<typeof progressRecipe>
export type ProgressParts = RecipeParts<typeof progressRecipe>

export const progressRecipe = tv({
  defaultVariants: { intent: 'primary', size: 'md', rounded: 'md', striped: false },
  slots: {
    root: 'flex w-full flex-col items-center bg-transparent',
    label: '',
    // 圆形下经祖先 data-progress-circle-container 限定为覆盖定位（线性保持行内静态）
    valueText: [
      'leading-none font-medium tabular-nums',
      'in-data-progress-circle-container:absolute',
      'in-data-progress-circle-container:inset-0',
      'in-data-progress-circle-container:flex',
      'in-data-progress-circle-container:items-center',
      'in-data-progress-circle-container:justify-center',
    ],
    track: [
      'w-full',
      'overflow-hidden',
      'bg-ui',
      // 'data-[orientation=horizontal]:h-3',
      // 'data-[orientation=horizontal]:w-full',
      // 'data-[orientation=vertical]:h-full',
      // 'data-[orientation=vertical]:w-3',
    ],
    range: [
      'h-full',
      'data-[orientation=horizontal]:h-full',
      'data-[orientation=vertical]:w-full',
      'data-[state=indeterminate]:animate-skim-x',
    ],
    view: '',
    circleContainer: 'relative inline-flex items-center justify-center',
    circle: 'data-[state=indeterminate]:animate-spin',
    circleRange: [
      'transition-[stroke-dasharray,stroke-dashoffset] duration-600',
      'data-[state=indeterminate]:animate-skim-dash',
    ],
    circleTrack: '',
  },
  variants: {
    /** 语义意图，控制轨道与进度条的颜色方案。 */
    intent: {
      neutral: {
        track: 'bg-ui',
        range: 'bg-neutral data-[state=indeterminate]:bg-edge',
        circleTrack: 'stroke-ui',
        circleRange: 'stroke-neutral data-[state=indeterminate]:stroke-edge',
      },
      primary: {
        track: 'bg-primary-ui',
        range: 'bg-primary data-[state=indeterminate]:bg-primary-edge',
        circleTrack: 'stroke-primary-ui',
        circleRange: 'stroke-primary data-[state=indeterminate]:stroke-primary-edge',
      },
      info: {
        track: 'bg-info-ui',
        range: 'bg-info data-[state=indeterminate]:bg-info-edge',
        circleTrack: 'stroke-info-ui',
        circleRange: 'stroke-info data-[state=indeterminate]:stroke-info-edge',
      },
      success: {
        track: 'bg-success-ui',
        range: 'bg-success data-[state=indeterminate]:bg-success-edge',
        circleTrack: 'stroke-success-ui',
        circleRange: 'stroke-success data-[state=indeterminate]:stroke-success-edge',
      },
      warning: {
        track: 'bg-warning-ui',
        range: 'bg-warning data-[state=indeterminate]:bg-warning-edge',
        circleTrack: 'stroke-warning-ui',
        circleRange: 'stroke-warning data-[state=indeterminate]:stroke-warning-edge',
      },
      danger: {
        track: 'bg-danger-ui',
        range: 'bg-danger data-[state=indeterminate]:bg-danger-edge',
        circleTrack: 'stroke-danger-ui',
        circleRange: 'stroke-danger data-[state=indeterminate]:stroke-danger-edge',
      },
    },
    /** 条纹状态，控制进度条是否显示条纹及是否滚动。 */
    striped: {
      static: { range: 'striped' },
      animate: { range: 'animate-stripes striped' },
      false: {},
    },
    /** 尺寸，控制条形轨道高度或圆形轨道直径。 */
    size: {
      // --circ 为当档实测周长（C=2πr，r=(--size - --thickness)/2），供 skim-dash 逐元素无缝循环
      xs: {
        track: 'h-0.5',
        circle: '[--circ:63px] [--size:24px] [--thickness:4px]',
        valueText: 'text-tiny',
      },
      sm: {
        track: 'h-1',
        circle: '[--circ:85px] [--size:32px] [--thickness:5px]',
        valueText: 'text-tiny',
      },
      md: {
        track: 'h-1.5',
        circle: '[--circ:107px] [--size:40px] [--thickness:6px]',
        valueText: 'text-xs',
      },
      lg: {
        track: 'h-2',
        circle: '[--circ:129px] [--size:48px] [--thickness:7px]',
        valueText: 'text-sm',
      },
      xl: {
        track: 'h-2.5',
        circle: '[--circ:176px] [--size:64px] [--thickness:8px]',
        valueText: 'text-sm',
      },
    },
    /** 圆角，控制条形轨道与圆形端点的形状。 */
    rounded: {
      none: {
        track: 'rounded-none',
        range: 'rounded-none',
        circleRange: '[stroke-linecap:butt]',
      },
      sm: {
        track: 'rounded-sm',
        range: 'rounded-sm',
        circleRange: '[stroke-linecap:round]',
      },
      md: {
        track: 'rounded-md',
        range: 'rounded-md',
        circleRange: '[stroke-linecap:round]',
      },
      lg: {
        track: 'rounded-lg',
        range: 'rounded-lg',
        circleRange: '[stroke-linecap:round]',
      },
      full: {
        track: 'rounded-full',
        range: 'rounded-full',
        circleRange: '[stroke-linecap:round]',
      },
    },
  },
})
