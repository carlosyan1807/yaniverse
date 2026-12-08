'use client'

import type { ItemProps } from './primitives.ts'
import { Item, partAttrs } from './primitives.ts'

export interface BreadcrumbItemProps extends ItemProps {
  /** 当前页项；为 true 时输出 `aria-current="page"` 与 `data-current`。 */
  current?: boolean
}

/** @element li */
export function BreadcrumbItem({ current, ...rest }: BreadcrumbItemProps) {
  return (
    <Item
      {...partAttrs.item}
      aria-current={current ? 'page' : undefined}
      data-current={current || undefined}
      {...rest}
    />
  )
}

BreadcrumbItem.displayName = 'BreadcrumbItem'
