'use client'

import { IconX } from '#/components/icons/index.ts'

import type { ClearTriggerProps } from './primitives.ts'
import { ClearTrigger } from './primitives.ts'
export interface SelectClearTriggerProps extends ClearTriggerProps {}

/**
 * 默认显示关闭图标；空值时自动隐藏。须与 `Select.Trigger` 并列放在 `Select.Control` 下，
 * 不要嵌进 `Select.Trigger` 内。
 *
 * @element button
 */
export function SelectClearTrigger({ children, ...rest }: SelectClearTriggerProps) {
  return <ClearTrigger {...rest}>{children ?? <IconX />}</ClearTrigger>
}

SelectClearTrigger.displayName = 'SelectClearTrigger'
