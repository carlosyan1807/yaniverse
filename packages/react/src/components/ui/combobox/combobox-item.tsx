'use client'

import type { ReactNode } from 'react'

import { isUndefined } from '@yaniverse/toolkit/predicate'

import { IconCheck } from '#/components/icons/index.ts'
import { splitProps } from '#/utils/split-props.ts'

import type { WithItemContent } from '../item-content/index.ts'
import { ItemContent, itemContentPublicPropKeys } from '../item-content/index.ts'
import type { ItemProps } from './primitives.ts'
import { Item, ItemIndicator } from './primitives.ts'

export interface ComboboxItemProps extends WithItemContent<ItemProps> {
  /**
   * 自定义选中指示内容（渲染于 `ItemIndicator` 内部，宿于 ItemContent 的
   * before/after 边道，选中状态联动由组件固化）。
   * `asChild` 下本通道不生效（无 ItemContent 可宿，调用方按受控选中态自渲染）。
   *
   * @defaultValue `<IconCheck />`
   */
  indicator?: ReactNode
  /**
   * 选中指示所在边道（combobox 惯例为尾部）。
   *
   * @defaultValue `'end'`
   */
  indicatorSide?: 'start' | 'end'
}

/**
 * 带 ItemContent 布局与内置选中指示的组合框选项。
 *
 * @element div
 *
 * @param props - ComboboxItemProps
 * @returns 组合框选项元素
 * @example
 * <ComboboxItem item={item}>
 *   <ComboboxItemText>{item.label}</ComboboxItemText>
 * </ComboboxItem>
 */
export function ComboboxItem({ indicator, indicatorSide = 'end', children, ...props }: ComboboxItemProps) {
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

ComboboxItem.displayName = 'ComboboxItem'
