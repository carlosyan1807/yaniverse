'use client'

import type { AfterProps } from './primitives.ts'
import { After, partAttrs } from './primitives.ts'

export interface ItemContentAfterProps extends AfterProps {}

/**
 * 承载尾部指示器。
 *
 * @element div
 */
export function ItemContentAfter(props: ItemContentAfterProps) {
  return <After {...partAttrs.after} {...props} />
}

ItemContentAfter.displayName = 'ItemContentAfter'
