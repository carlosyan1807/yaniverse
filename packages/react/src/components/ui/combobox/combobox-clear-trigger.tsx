'use client'

import { IconX } from '#/components/icons/index.ts'

import type { ClearTriggerProps } from './primitives.ts'
import { ClearTrigger } from './primitives.ts'

export interface ComboboxClearTriggerProps extends ClearTriggerProps {}

/**
 * 清空输入按钮（默认关闭图标；空值时 zag 自动隐藏）。宿于 `IndicatorGroup` 内，
 * 自带事件恢复；禁止套进 Input/Trigger 内（button 嵌 button 非法，且冒泡误触）。
 *
 * @element button
 */
export function ComboboxClearTrigger({ children, tabIndex = 0, ...rest }: ComboboxClearTriggerProps) {
  return (
    <ClearTrigger tabIndex={tabIndex} {...rest}>
      {children ?? <IconX />}
    </ClearTrigger>
  )
}

ComboboxClearTrigger.displayName = 'ComboboxClearTrigger'
