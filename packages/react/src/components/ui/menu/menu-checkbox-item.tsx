'use client'

import type { ReactNode } from 'react'

import { isUndefined } from '@yaniverse/toolkit/predicate'

import { IconCheck } from '#/components/icons/index.ts'
import { splitProps } from '#/utils/split-props.ts'

import type { WithItemContent } from '../item-content/index.ts'
import { ItemContent, itemContentPublicPropKeys } from '../item-content/index.ts'
import type { CheckboxItemProps } from './primitives.ts'
import { CheckboxItem, ItemIndicator } from './primitives.ts'

export interface MenuCheckboxItemProps extends WithItemContent<CheckboxItemProps> {
  /**
   * 选中指示内容，渲染在 `Menu.ItemIndicator` 内。
   *
   * 只替换指示内容，不改变选中状态；`asChild` 下不生效。
   *
   * @defaultValue `<IconCheck />`
   */
  indicator?: ReactNode
  /**
   * 选中指示所在边道。
   *
   * @defaultValue `'start'`
   */
  indicatorSide?: 'start' | 'end'
}

/**
 * 内置选中指示；`indicatorSide` 控制指示位于头部还是尾部。
 *
 * @element div
 */
export function MenuCheckboxItem({ indicator, indicatorSide = 'start', children, ...props }: MenuCheckboxItemProps) {
  const [{ asChild, ...itemContentProps }, rest] = splitProps(props, itemContentPublicPropKeys)
  const resolvedIndicator = isUndefined(indicator) ? <IconCheck /> : indicator
  const indicatorNode = <ItemIndicator>{resolvedIndicator}</ItemIndicator>

  return (
    <CheckboxItem asChild={asChild} {...rest}>
      {asChild ? (
        children
      ) : (
        <ItemContent
          {...itemContentProps}
          before={indicatorSide === 'start' ? indicatorNode : undefined}
          after={indicatorSide === 'end' ? indicatorNode : undefined}>
          {children}
        </ItemContent>
      )}
    </CheckboxItem>
  )
}

MenuCheckboxItem.displayName = 'MenuCheckboxItem'
