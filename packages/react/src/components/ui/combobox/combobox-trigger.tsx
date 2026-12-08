'use client'

import { IconDirection } from '#/components/icons/index.ts'

import type { TriggerProps } from './primitives.ts'
import { Trigger } from './primitives.ts'

export interface ComboboxTriggerProps extends TriggerProps {}

/**
 * 下拉 chevron 按钮（默认方向图标），宿于 `IndicatorGroup` 内（组穿透，自身恢复事件）。
 *
 * @element button
 */
export function ComboboxTrigger({ children, tabIndex = 0, ...rest }: ComboboxTriggerProps) {
  return (
    <Trigger tabIndex={tabIndex} {...rest}>
      {children ?? <IconDirection />}
    </Trigger>
  )
}

ComboboxTrigger.displayName = 'ComboboxTrigger'
