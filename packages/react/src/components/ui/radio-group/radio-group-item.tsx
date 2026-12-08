'use client'

import { useEffect } from 'react'

import { isNumber, isString } from '@yaniverse/toolkit'

import { injectBuiltin, validateItemText } from '#/components/shared/index.ts'

import type { ItemProps } from './primitives.ts'
import { Item, ItemHiddenInput, ItemText } from './primitives.ts'

export interface RadioGroupItemProps extends ItemProps {}

/**
 * RadioGroup 选项：内置隐藏输入框（无障碍 / 表单提交载体）排在子内容之后。
 *
 * 视觉部件（圆点 ItemControl、文字 ItemText、图标）由消费侧显式组合，
 * 组件自身不内置图标与文案——Icon 依赖归消费侧，保持 Item 与图标体系解耦。
 *
 * `asChild` 下隐藏输入框不可省（它承载提交值与可访问名），故注入进宿主 children，
 * 由宿主充当 label 本体。
 *
 * @param props - 见 {@link RadioGroupItemProps}
 * @returns 渲染 RadioGroup 项 + 子内容 + 隐藏输入框
 * @example
 * ```tsx
 * <RadioGroupItem value="a">
 *   <RadioGroupItemControl>
 *     <IconPointFilled />
 *   </RadioGroupItemControl>
 *   <RadioGroupItemText>选项 A</RadioGroupItemText>
 * </RadioGroupItem>
 * ```
 *
 * @element label
 */
export function RadioGroupItem({ asChild, children, ...restProps }: RadioGroupItemProps) {
  // 纯文本子内容由组件代劳包 ItemText：机器的隐藏输入框靠它的 id 取名
  // （`aria-labelledby` → `getItemLabelId`），不包则悬空、名字退化为整行文本。
  const isPlainText = isString(children) || isNumber(children)
  const resolvedChildren = isPlainText ? <ItemText>{children}</ItemText> : children

  const injected = injectBuiltin({
    asChild,
    children: resolvedChildren,
    builtin: <ItemHiddenInput />,
    name: 'RadioGroupItem',
  })

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' && !isPlainText) {
      validateItemText({ children, textPart: ItemText, owner: 'RadioGroupItem', textPartName: 'RadioGroup.ItemText' })
    }
  }, [children, isPlainText])

  return (
    <Item {...restProps} asChild={injected.asChild}>
      {injected.children}
    </Item>
  )
}

RadioGroupItem.displayName = 'RadioGroupItem'
