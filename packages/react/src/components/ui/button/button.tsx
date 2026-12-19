'use client'

import type { ReactNode } from 'react'

import { warning } from '#/utils/warning.ts'

import { Ripple } from '../press-effect/index.ts'
import { defaultLoadingIndicator } from './loading-indicator.tsx'
import type { RootProps } from './primitives.ts'
import { partAttrs, Root } from './primitives.ts'
import { useButtonState } from './use-button.ts'
export interface ButtonProps extends RootProps {
  /** 前置内容（图标、徽标等）；自动隐藏于辅助技术。 */
  leading?: ReactNode
  /** 后置内容（图标、徽标等）；自动隐藏于辅助技术。 */
  trailing?: ReactNode
  /**
   * 加载态。自动设置 `aria-busy` / `aria-disabled` 并强制 `disabled`；
   * 指示器占用 `loadingPosition` 位，其余内容保留。
   * @defaultValue `false`
   */
  isLoading?: boolean
  /**
   * 加载指示器；传 `null` 表示不显示指示器。
   * @defaultValue `<Spinner />`
   */
  loadingIndicator?: ReactNode
  /**
   * 加载指示器位置；指示器位原内容被替换，其余内容保留。
   * @defaultValue `'leading'`
   */
  loadingPosition?: 'leading' | 'trailing' | undefined
  /** 是否启用涟漪效果；默认由按钮变体和全局配置决定。 */
  ripple?: boolean | undefined
}

/**
 * 支持前置/后置内容、加载态和可选涟漪效果；加载时保留可访问文本。
 *
 * @element button
 *
 * @example
 * ```tsx
 * <Button intent="primary" isLoading>保存</Button>
 * <Button intent="danger" leading={<IconTrash />}>删除</Button>
 * ```
 */
export function Button({
  isLoading = false,
  loadingIndicator,
  loadingPosition = 'leading',
  leading,
  trailing,
  ripple,
  variant,
  disabled,
  'aria-busy': ariaBusy,
  'aria-disabled': ariaDisabled,
  onClick,
  asChild,
  children,
  ...rest
}: ButtonProps) {
  const { shouldDisabled, rippleEnabled, ariaProps, handleClick } = useButtonState({
    isLoading,
    ripple,
    variant,
    disabled,
    'aria-busy': ariaBusy,
    'aria-disabled': ariaDisabled,
    onClick,
  })

  const resolvedIndicator = loadingIndicator !== undefined ? loadingIndicator : defaultLoadingIndicator
  // 加载时只替换指示器位，其余内容保留。
  const leadingNode = isLoading && loadingPosition === 'leading' ? resolvedIndicator : leading
  const trailingNode = isLoading && loadingPosition === 'trailing' ? resolvedIndicator : trailing

  // asChild 下不注入槽与涟漪，仅开发期提示。
  if (asChild && (leadingNode != null || trailingNode != null)) {
    warning('Button', 'asChild 下 leading/trailing 不渲染（宿主整件替换）；请把图标等内容写进宿主内部。')
  }

  return (
    <Root
      {...partAttrs.root}
      {...rest}
      {...ariaProps}
      asChild={asChild}
      variant={variant}
      disabled={asChild ? undefined : shouldDisabled}
      onClick={handleClick}>
      {asChild ? (
        children
      ) : (
        <>
          {leadingNode}
          {children}
          {trailingNode}
          {rippleEnabled && <Ripple />}
        </>
      )}
    </Root>
  )
}

Button.displayName = 'Button'
