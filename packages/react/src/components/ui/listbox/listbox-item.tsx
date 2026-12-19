'use client'

import type { ReactNode } from 'react'

import { isUndefined } from '@yaniverse/toolkit/predicate'

import { IconCheck } from '#/components/icons/index.ts'
import { splitProps } from '#/utils/split-props.ts'

import type { WithItemContent } from '../item-content/index.ts'
import { ItemContent, itemContentPublicPropKeys } from '../item-content/index.ts'
import type { ItemProps } from './primitives.ts'
import { Item, ItemIndicator } from './primitives.ts'

export interface ListboxItemProps extends WithItemContent<ItemProps> {
  /**
   * 自定义选中指示内容（渲染于 `ItemIndicator` 内部，宿于 ItemContent 的
   * before/after 边道，选中状态联动由组件固化）。
   * `asChild` 下本通道不生效（无 ItemContent 可宿，调用方按受控选中态自渲染）。
   *
   * @defaultValue `<IconCheck />`
   */
  indicator?: ReactNode
  /**
   * 选中指示所在边道（listbox 惯例为尾部）。
   *
   * @defaultValue `'end'`
   */
  indicatorSide?: 'start' | 'end'
  /**
   * 悬停即跟踪（zag listbox 独有门，默认关）。开则鼠标所到即写入 highlightedValue
   * （`aria-activedescendant` 跟随，读屏可用）；可视高亮另需 focus-visible 上下文
   * （zag 公式，纯鼠标会话不亮 `data-highlighted`），纯鼠标视觉由 CSS `:hover` 处理。
   *
   * @defaultValue `true`
   */
  highlightOnHover?: boolean
}

/**
 * 集成 ItemContent 的布局与状态。
 *
 * @element div
 */
export function ListboxItem({
  children,
  indicator,
  indicatorSide = 'end',
  highlightOnHover = true,
  ...props
}: ListboxItemProps) {
  const [{ asChild, ...itemContentProps }, rest] = splitProps(props, itemContentPublicPropKeys)
  const resolvedIndicator = isUndefined(indicator) ? <IconCheck /> : indicator
  const indicatorNode = <ItemIndicator>{resolvedIndicator}</ItemIndicator>

  return (
    <Item highlightOnHover={highlightOnHover} asChild={asChild} {...rest}>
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

ListboxItem.displayName = 'ListboxItem'
