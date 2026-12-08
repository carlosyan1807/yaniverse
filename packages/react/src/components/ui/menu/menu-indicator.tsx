'use client'

import { IconChevronDown } from '#/components/icons/index.ts'

import type { IndicatorProps } from './primitives.ts'
import { Indicator } from './primitives.ts'

export interface MenuIndicatorProps extends IndicatorProps {}

/**
 * 缺省显示下开箭头；仅用于根触发器，子菜单指示由 `Menu.TriggerItem` 管理。
 *
 * @element div
 */
export function MenuIndicator({ children, ...rest }: MenuIndicatorProps) {
  return <Indicator {...rest}>{children ?? <IconChevronDown />}</Indicator>
}

MenuIndicator.displayName = 'MenuIndicator'
