'use client'

import type { ReactNode } from 'react'

import { isUndefined, runIfFn } from '@yaniverse/toolkit'

import { useAvatarGroupContext } from './context.ts'
import type { CountProps } from './primitives.ts'
import { Count, partAttrs } from './primitives.ts'

export interface AvatarGroupCountState {
  remaining: number
}

export interface AvatarGroupCountProps extends Omit<CountProps, 'children'> {
  /**
   * 计数内容；函数形态接收 Root 计算出的剩余成员数量。
   * 未传时显示默认的 `+{remaining}`；显式传入节点（包括 null/false）时以用户内容为准。
   */
  children?: ReactNode | ((state: AvatarGroupCountState) => ReactNode)
}

/**
 * 头像组的溢出计数件：children 优先，缺省显示 Root 计算出的 `+remaining`。
 * 交互由应用层用 `asChild` 包裹真正的按钮提供。
 *
 * @element div
 */
export function AvatarGroupCount({ children, ...rest }: AvatarGroupCountProps) {
  const { remaining } = useAvatarGroupContext()
  return (
    <Count {...partAttrs.count} {...rest}>
      {isUndefined(children) ? `+${remaining}` : runIfFn(children, { remaining })}
    </Count>
  )
}

AvatarGroupCount.displayName = 'AvatarGroupCount'
