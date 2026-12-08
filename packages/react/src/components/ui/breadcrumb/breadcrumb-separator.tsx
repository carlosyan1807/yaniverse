'use client'

import { IconChevronRight } from '#/components/icons/index.ts'

import type { SeparatorProps } from './primitives.ts'
import { partAttrs, Separator } from './primitives.ts'

export interface BreadcrumbSeparatorProps extends SeparatorProps {}

/**
 * 默认渲染带 `aria-hidden` 的箭头图标，可经 `children` 替换。
 *
 * @element li
 */
export function BreadcrumbSeparator({ children, ...rest }: BreadcrumbSeparatorProps) {
  return (
    <Separator {...partAttrs.separator} aria-hidden {...rest}>
      {children ?? <IconChevronRight />}
    </Separator>
  )
}

BreadcrumbSeparator.displayName = 'BreadcrumbSeparator'
