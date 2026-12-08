'use client'

import { splitProps } from '#/utils/split-props.ts'

import type { WithItemContent } from '../item-content/index.ts'
import { ItemContent, itemContentPublicPropKeys } from '../item-content/index.ts'
import type { ItemProps } from './primitives.ts'
import { Item } from './primitives.ts'

export interface MenuItemProps extends WithItemContent<ItemProps> {}

/**
 * 默认用 `ItemContent` 承载标题、前后槽与描述；`asChild` 时整件替换。
 *
 * @element div
 */
export function MenuItem({ children, ...props }: MenuItemProps) {
  const [{ asChild, ...itemContentProps }, rest] = splitProps(props, itemContentPublicPropKeys)

  return (
    <Item asChild={asChild} {...rest}>
      {asChild ? children : <ItemContent {...itemContentProps}>{children}</ItemContent>}
    </Item>
  )
}

MenuItem.displayName = 'MenuItem'
