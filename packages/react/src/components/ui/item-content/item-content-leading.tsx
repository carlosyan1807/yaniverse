'use client'

import type { LeadingProps } from './primitives.ts'
import { Leading, partAttrs } from './primitives.ts'

export interface ItemContentLeadingProps extends LeadingProps {}

/**
 * 承载图标、`Kbd` 或徽标等内容。
 *
 * @element div
 */
export function ItemContentLeading(props: ItemContentLeadingProps) {
  return <Leading {...partAttrs.leading} {...props} />
}

ItemContentLeading.displayName = 'ItemContentLeading'
