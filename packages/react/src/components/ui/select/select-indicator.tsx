'use client'

import { IconDirection } from '#/components/icons/index.ts'

import type { IndicatorProps } from './primitives.ts'
import { Indicator } from './primitives.ts'
export interface SelectIndicatorProps extends IndicatorProps {}

/**
 * 默认随 `Select.Trigger` 组装；`children` 可替换图标。
 *
 * @element div
 */
export function SelectIndicator({ children, ...rest }: SelectIndicatorProps) {
  return <Indicator {...rest}>{children ?? <IconDirection />}</Indicator>
}

SelectIndicator.displayName = 'SelectIndicator'
