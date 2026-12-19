'use client'

import type { ReactNode } from 'react'

import { isUndefined } from '@yaniverse/toolkit/predicate'

import { IconCheck } from '#/components/icons/index.ts'
import { splitProps } from '#/utils/split-props.ts'

import type { WithItemContent } from '../item-content/index.ts'
import { ItemContent, itemContentPublicPropKeys } from '../item-content/index.ts'
import type { ItemProps } from './primitives.ts'
import { Item, ItemIndicator } from './primitives.ts'
export interface SelectItemProps extends WithItemContent<ItemProps> {
  /**
   * 选中指示内容。
   *
   * `asChild` 下不生效，由调用方按受控选中态自行渲染。
   * @defaultValue `<IconCheck />`
   */
  indicator?: ReactNode
  /**
   * 选中指示所在边道。
   * @defaultValue `'end'`
   */
  indicatorSide?: 'start' | 'end'
}

/**
 * 默认在文本前/后放置选中指示；`asChild` 下由调用方自行渲染。
 *
 * @element div
 */
export function SelectItem({ indicator, indicatorSide = 'end', children, ...props }: SelectItemProps) {
  const [{ asChild, ...itemContentProps }, rest] = splitProps(props, itemContentPublicPropKeys)
  const resolvedIndicator = isUndefined(indicator) ? <IconCheck /> : indicator
  const indicatorNode = <ItemIndicator>{resolvedIndicator}</ItemIndicator>

  return (
    <Item asChild={asChild} {...rest}>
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
    </Item>
  )
}

SelectItem.displayName = 'SelectItem'
