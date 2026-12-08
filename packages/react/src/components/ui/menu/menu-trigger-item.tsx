'use client'

import type { ReactNode } from 'react'

import { isUndefined } from '@yaniverse/toolkit/predicate'

import { IconChevronRight } from '#/components/icons/index.ts'
import { splitProps } from '#/utils/split-props.ts'

import type { WithItemContent } from '../item-content/index.ts'
import { ItemContent, itemContentPublicPropKeys } from '../item-content/index.ts'
import type { TriggerItemProps } from './primitives.ts'
import { partAttrs, TriggerItem, TriggerItemIndicator } from './primitives.ts'

export interface MenuTriggerItemProps extends WithItemContent<TriggerItemProps> {
  /**
   * 子菜单指示元素，替换整个尾部指示内容。
   *
   * @defaultValue `<IconChevronRight />`
   */
  indicator?: ReactNode
}

/**
 * 默认用 `ItemContent` 承载标题、前后槽与描述，并在尾部放子菜单指示。
 *
 * @element div
 */
export function MenuTriggerItem({ indicator, children, ...props }: MenuTriggerItemProps) {
  const [{ asChild, ...itemContentProps }, rest] = splitProps(props, itemContentPublicPropKeys)
  // 缺省 chevron 裸图标：色调由 recipe triggerItemIndicator 槽经 currentColor 承担，
  // 镜像是方向逻辑，落图标本体；调用方自传 indicator 时两者自理
  const resolvedIndicator = isUndefined(indicator) ? <IconChevronRight /> : indicator

  return (
    <TriggerItem asChild={asChild} {...rest}>
      {asChild ? (
        children
      ) : (
        <ItemContent
          {...itemContentProps}
          after={<TriggerItemIndicator {...partAttrs.triggerItemIndicator}>{resolvedIndicator}</TriggerItemIndicator>}>
          {children}
        </ItemContent>
      )}
    </TriggerItem>
  )
}

MenuTriggerItem.displayName = 'MenuTriggerItem'
