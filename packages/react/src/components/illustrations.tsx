import { cn } from '@yaniverse/design/styling'

/**
 * 多色插画集（编译期具名 React SVG 组件）。
 *
 * 与 `ui/icon` 的 `Icon` 分界：Icon 走 iconData 运行时按名查表（应用层图标通道，
 * 构建期单色化强制 currentColor）；本文件是组件内置装饰插画——编译期直接渲染、
 * 多色 token 化（fill/stroke 吃 `--color-*` 主题层），**不走 iconData**。
 * 与 `components/icons/`（内置单色 React SVG 图标集域：生成产物 + 呈现基座）同构并列。
 */

export interface EmptyBoxIllustrationProps {
  /** 额外类名（落在 svg 上；尺寸经 `size-*`/`w-*` 控制，缺省 64×41） */
  className?: string | undefined
}

/**
 * 空盒插画（空态装饰）：箱体 + 地面阴影双色组合。
 *
 * 纯装饰：`aria-hidden`（文案由消费方伴随输出，读屏不重复）。
 * 色票走主题 token——阴影 `fill-edge`、描边 `stroke-seam`、盒体 `fill-surface`，
 * 自动跟随亮暗主题；viewBox 64×41，缺省尺寸 64px 宽。
 */
export function EmptyBoxIllustration({ className }: EmptyBoxIllustrationProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn('h-auto w-16 shrink-0', className)}
      viewBox="0 0 64 41"
      fill="none"
      focusable="false">
      <ellipse className="fill-edge" cx="32" cy="33" rx="32" ry="7" />
      <g className="stroke-seam">
        <path className="stroke-seam" d="M55 12.8 44.9 1.3Q44 0 42.9 0H21.1q-1.2 0-2 1.3L9 12.8V22h46z" />
        <path
          className="fill-surface stroke-seam"
          d="M41.6 16c0-1.7 1-3 2.2-3H55v18.1c0 2.2-1.3 3.9-3 3.9H12c-1.7 0-3-1.7-3-3.9V13h11.2c1.2 0 2.2 1.3 2.2 3s1 2.9 2.2 2.9h14.8c1.2 0 2.2-1.4 2.2-3"
        />
      </g>
    </svg>
  )
}

EmptyBoxIllustration.displayName = 'EmptyBoxIllustration'
