/**
 * 通用图标底座：可塞任意 children 的 SVG 呈现基座。
 *
 * em 相对尺寸（1.25em）/ currentColor / 缺省装饰性 ARIA（aria-label 时 role=img）。
 * 定位对齐 iconify 生态的底座角色：库内生成组件（icon-set.gen.tsx）以它呈现
 * 清单图标；应用可自持 SVG 内容复用同一底座，而非各包再造一份。
 */
import type { ComponentProps } from 'react'

import { cn } from '@yaniverse/design/styling'

/** 与原生 svg 属性完全同构：viewBox/children 沿用原生可选形态，裸用底座时自持责任 */
export type IconProps = ComponentProps<'svg'>

/** 通用图标底座。 */
export function Icon({ viewBox, className, 'aria-hidden': ariaHidden, role, children, ...props }: IconProps) {
  const hasLabel = Boolean(props['aria-label']?.trim() || props['aria-labelledby']?.trim())

  return (
    // biome-ignore lint/a11y/noSvgWithoutTitle: ARIA 由运行时 props 决定（aria-hidden 装饰 / role=img + aria-label 语义），静态检查不可见
    <svg
      data-icon-root=""
      fill="currentColor"
      width="1.25em"
      height="1.25em"
      focusable="false"
      viewBox={viewBox}
      aria-hidden={ariaHidden ?? !hasLabel}
      role={role ?? (hasLabel ? 'img' : 'presentation')}
      className={cn('shrink-0', className)}
      {...props}>
      {children}
    </svg>
  )
}
