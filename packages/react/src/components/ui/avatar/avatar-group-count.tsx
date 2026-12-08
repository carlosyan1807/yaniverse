'use client'

import type { MouseEventHandler } from 'react'

import { AvatarFallback } from './avatar-fallback.tsx'
import { AvatarRoot } from './avatar-root.tsx'
import type { GroupCountProps } from './primitives.ts'
export interface AvatarGroupCountProps extends Omit<GroupCountProps, 'onClick'> {
  /**
   * 点击回调；传入时渲染为原生 `<button type="button">`，否则使用默认的 `<div>` 根元素。
   */
  onClick?: MouseEventHandler<HTMLButtonElement> | undefined
}

/**
 * 传入 `onClick` 时渲染为 `<button>`。
 *
 * 用于在头像组末尾显示剩余数量（如 `+3`）；内容由 `children` 提供。
 *
 * @element div
 */
export function AvatarGroupCount({ onClick, children, ...rest }: AvatarGroupCountProps) {
  if (onClick != null) {
    return (
      <AvatarRoot {...rest} asChild>
        <button type="button" onClick={onClick}>
          <AvatarFallback initials={false}>{children}</AvatarFallback>
        </button>
      </AvatarRoot>
    )
  }

  return (
    <AvatarRoot {...rest}>
      <AvatarFallback initials={false}>{children}</AvatarFallback>
    </AvatarRoot>
  )
}

AvatarGroupCount.displayName = 'AvatarGroupCount'
