'use client'

import type { IndicatorGroupProps } from './primitives.ts'
import { IndicatorGroup, partAttrs } from './primitives.ts'
export interface SelectIndicatorGroupProps extends IndicatorGroupProps {}

/**
 * 绝对定位在触发器右侧，整体不拦截指针；清空按钮单独恢复点击。
 *
 * @element div
 */
export function SelectIndicatorGroup({ children, ...rest }: SelectIndicatorGroupProps) {
  return (
    <IndicatorGroup {...partAttrs.indicatorGroup} {...rest}>
      {children}
    </IndicatorGroup>
  )
}

SelectIndicatorGroup.displayName = 'SelectIndicatorGroup'
