'use client'

import type { ReactNode } from 'react'
import { useState } from 'react'

import type { GetInitialsOptions } from '@yaniverse/toolkit/string'
import { getInitials } from '@yaniverse/toolkit/string'

import { useTimeout } from '#/hooks/index.ts'

import type { FallbackProps } from './primitives.ts'
import { Fallback, useAvatarContext } from './primitives.ts'
export interface AvatarFallbackProps extends FallbackProps {
  /**
   * 延迟渲染毫秒数，避免图片快速加载时回退内容闪烁。
   * 仅与 `Avatar.Image` 同用时才有意义。
   * @defaultValue `0`
   */
  delayMs?: number | undefined
  /**
   * 图片未就绪时显示的指示器内容。
   *
   * 未提供时沿用回退内容：字符串 `children` 会按 `initials` 缩写，
   * 其余 `children` 原样显示；若设置了 `delayMs`，延迟结束前不显示任何内容。
   *
   * 图片加载失败时也会显示；独立于 `Avatar.Image` 使用时无法区分加载与错误。
   */
  loadingIndicator?: ReactNode

  /**
   * 字符串 `children` 的首字母缩写控制；非字符串原样显示。
   *
   * - `false`：不缩写
   * - 对象：透传 `getInitials` 选项
   */
  initials?: GetInitialsOptions | false | undefined
}

/**
 * 图片未加载或加载失败时显示；支持延迟占位、加载指示器和字符串首字母缩写。
 *
 * @element span
 */
export function AvatarFallback({ children, delayMs, loadingIndicator, initials, ...rest }: AvatarFallbackProps) {
  const { loaded } = useAvatarContext()
  const [delayElapsed, setDelayElapsed] = useState(delayMs === undefined || delayMs <= 0)
  useTimeout(() => setDelayElapsed(true), { timeout: delayMs ?? 0 })
  // 状态优先级：延迟占位 > 加载指示器 > 内容。
  const waiting = !loaded && !delayElapsed
  const spinning = !loaded && delayElapsed && loadingIndicator !== undefined
  const body = waiting
    ? null
    : spinning
      ? loadingIndicator
      : typeof children === 'string' && initials !== false
        ? getInitials(children, initials || undefined)
        : children
  return (
    <Fallback {...rest} hidden={false} aria-hidden={rest['aria-hidden'] ?? loaded}>
      {body}
    </Fallback>
  )
}

AvatarFallback.displayName = 'AvatarFallback'
