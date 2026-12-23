'use client'

import type { ReactElement, ReactNode } from 'react'
import { Children, isValidElement, useMemo } from 'react'

import { avatarGroupRecipe } from '@yaniverse/design/recipes'
import { isUndefined } from '@yaniverse/toolkit/predicate'

import { splitProps, warning } from '#/utils/index.ts'

import { AvatarGroupCount } from './avatar-group-count.tsx'
import type { AvatarGroupContextValue } from './context.ts'
import { AvatarGroupContext } from './context.ts'
import type { RootProps } from './primitives.ts'
import { partAttrs, Root } from './primitives.ts'

export interface AvatarGroupRootProps extends RootProps {
  /**
   * 最多显示的普通项目数量；显式 `AvatarGroup.Count` 不占名额。
   */
  max?: number | undefined
  /**
   * 组成员总数，用于计算溢出数量；缺省按普通项目数量计算。
   */
  total?: number | undefined
}

/**
 * 横向叠排头像组；组级 variant / intent / size / rounded 作为子 Avatar 与 Count 的缺省值，
 * 自身负责布局与溢出计数。
 *
 * 直接子节点按 `isValidElement` 过滤，数组展开，Fragment 视作单个项目；嵌套在子节点内的
 * Count 不参与提取。显式 Count 会被提取到末尾且只保留第一个；未提供 Count 且存在剩余
 * 成员时自动补一个默认 Count。
 *
 * @element div
 */
export function AvatarGroupRoot({ children, max, total, ...rest }: AvatarGroupRootProps) {
  const [ownVariants, restProps] = splitProps(rest, avatarGroupRecipe.variantKeys)
  const { variant, intent, size, rounded } = ownVariants

  const items: ReactElement[] = []
  const countElements: ReactElement[] = []
  for (const child of Children.toArray(children)) {
    if (!isValidElement(child)) continue
    if (child.type === AvatarGroupCount) {
      countElements.push(child)
    } else {
      items.push(child)
    }
  }

  if (countElements.length > 1) {
    warning('AvatarGroup', `检测到 ${countElements.length} 个 AvatarGroup.Count，仅保留第一个并移动到末尾。`)
  }

  const shownItems = isUndefined(max) ? items : items.slice(0, Math.max(0, max))
  const totalCount = Math.max(0, total ?? items.length)
  const remaining = Math.max(0, totalCount - shownItems.length)

  const renderedChildren: ReactNode[] = [...shownItems]
  if (countElements.length > 0) {
    renderedChildren.push(countElements[0])
  } else if (remaining > 0) {
    renderedChildren.push(<AvatarGroupCount key="avatar-group-auto-count" />)
  }

  const contextValue = useMemo<AvatarGroupContextValue>(
    () => ({ variant, intent, size, rounded, remaining }),
    [variant, intent, size, rounded, remaining],
  )

  return (
    <AvatarGroupContext.Provider value={contextValue}>
      <Root {...partAttrs.root} {...ownVariants} {...restProps}>
        {renderedChildren}
      </Root>
    </AvatarGroupContext.Provider>
  )
}

AvatarGroupRoot.displayName = 'AvatarGroupRoot'
