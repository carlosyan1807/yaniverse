'use client'

import type { ReactNode } from 'react'

import { warning } from '#/utils/warning.ts'

import { Ripple } from '../press-effect/index.ts'
import { defaultLoadingIndicator } from './loading-indicator.tsx'
import type { IconRootProps } from './primitives.ts'
import { IconRoot, partAttrs } from './primitives.ts'
import { useButtonState } from './use-button.ts'
export interface IconButtonProps extends Omit<IconRootProps, 'aria-label'> {
  /**
   * 图标按钮的可访问名。
   *
   * icon-only 按钮必须提供；`asChild` 时也可由命名宿主提供。
   * 两者都没有时，开发环境会提示。
   */
  'aria-label'?: string | undefined
  /**
   * 加载态。自动设置 `aria-busy` / `aria-disabled`，用指示器替换内容，
   * 并强制 `disabled`。
   * @defaultValue `false`
   */
  isLoading?: boolean
  /**
   * 加载指示器。
   * @defaultValue `<Spinner />`
   */
  loadingIndicator?: ReactNode
  /** 是否启用涟漪效果；默认由按钮变体和全局配置决定。 */
  ripple?: boolean | undefined
}

/**
 * 方形、无内边距；行为与 Button 一致。不内置 Tooltip，
 * 请用 `Tooltip.Trigger asChild` 包裹本组件。
 *
 * @element button
 *
 * @example
 * ```tsx
 * <IconButton intent="primary" aria-label={m.create()}>
 *   <IconSettings />
 * </IconButton>
 * ```
 */
export function IconButton({
  isLoading = false,
  loadingIndicator,
  ripple,
  variant,
  disabled,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  'aria-busy': ariaBusy,
  'aria-disabled': ariaDisabled,
  onClick,
  asChild,
  children,
  ...rest
}: IconButtonProps) {
  // 没有显式名字，也没有命名宿主时，开发期提示。
  if (ariaLabel == null && ariaLabelledBy == null) {
    warning(
      'IconButton',
      '缺少可访问名：请传 aria-label；若由命名宿主（如 Pagination trigger 经机器 translations 注入）提供可忽略。',
    )
  }
  const { shouldDisabled, rippleEnabled, ariaProps, handleClick } = useButtonState({
    isLoading,
    ripple,
    variant,
    disabled,
    'aria-busy': ariaBusy,
    'aria-disabled': ariaDisabled,
    onClick,
  })

  const resolvedChildren = isLoading
    ? loadingIndicator !== undefined
      ? loadingIndicator
      : defaultLoadingIndicator
    : children

  // asChild 下不注入涟漪或加载指示器，仅开发期提示。
  if (asChild && isLoading) {
    warning('IconButton', 'asChild 下 isLoading 不替换内容（宿主整件替换）；加载态请写进宿主内部。')
  }

  return (
    <IconRoot
      {...partAttrs.root}
      {...rest}
      {...ariaProps}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      asChild={asChild}
      variant={variant}
      disabled={asChild ? undefined : shouldDisabled}
      onClick={handleClick}>
      {asChild ? (
        children
      ) : (
        <>
          {resolvedChildren}
          {rippleEnabled && <Ripple />}
        </>
      )}
    </IconRoot>
  )
}

IconButton.displayName = 'IconButton'
