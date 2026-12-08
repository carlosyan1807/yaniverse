'use client'

import { useEffect } from 'react'

import { isNumber, isString } from '@yaniverse/toolkit'

import { injectBuiltin, validateItemText } from '#/components/shared/index.ts'

import type { ItemProps } from './primitives.ts'
import { Item, ItemHiddenInput, ItemText } from './primitives.ts'

export interface SegmentGroupItemProps extends ItemProps {}

/**
 * 自动内置隐藏输入框；纯文本 children 自动包一层 `SegmentGroup.ItemText`。
 *
 * 非纯文本内容需自行包含 `SegmentGroup.ItemText`，否则无障碍名称退化为整行文本（开发环境会告警）。
 *
 * @element label
 */
export function SegmentGroupItem({ asChild, children, ...rest }: SegmentGroupItemProps) {
  // 纯文本子内容由组件代劳包 ItemText：机器的隐藏输入框靠它的 id 取名
  // （`aria-labelledby` → `getItemLabelId`），不包则悬空、名字退化为整行文本。
  const isPlainText = isString(children) || isNumber(children)
  const resolvedChildren = isPlainText ? <ItemText>{children}</ItemText> : children

  // 隐藏输入框是 SET_VALUE 机器事件的唯一触发点，缺失时点击不切换选中态。
  const injected = injectBuiltin({
    asChild,
    children: resolvedChildren,
    builtin: <ItemHiddenInput />,
    name: 'SegmentGroupItem',
  })

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' && !isPlainText) {
      validateItemText({
        children,
        textPart: ItemText,
        owner: 'SegmentGroupItem',
        textPartName: 'SegmentGroup.ItemText',
      })
    }
  }, [children, isPlainText])

  return (
    <Item {...rest} asChild={injected.asChild}>
      {injected.children}
    </Item>
  )
}

SegmentGroupItem.displayName = 'SegmentGroupItem'
