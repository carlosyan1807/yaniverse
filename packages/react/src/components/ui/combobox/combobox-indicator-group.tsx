'use client'

import type { IndicatorGroupProps } from './primitives.ts'
import { IndicatorGroup, partAttrs } from './primitives.ts'

export interface ComboboxIndicatorGroupProps extends IndicatorGroupProps {}

/**
 * 尾部图标组浮层（X + chevron 的定位宿主，select 同构）。
 *
 * absolute 浮层居 Control 右端、整体穿透，事件由子件各自恢复（Trigger/Clear 自带
 * `pointer-events-auto`）；X 显隐不抖动布局。data 锚点经 `partAttrs` 手动补齐。
 *
 * @element div
 */
export function ComboboxIndicatorGroup({ children, ...rest }: ComboboxIndicatorGroupProps) {
  return (
    <IndicatorGroup {...partAttrs.indicatorGroup} {...rest}>
      {children}
    </IndicatorGroup>
  )
}

ComboboxIndicatorGroup.displayName = 'ComboboxIndicatorGroup'
