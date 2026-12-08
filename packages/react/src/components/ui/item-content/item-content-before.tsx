'use client'

import type { BeforeProps } from './primitives.ts'
import { Before, partAttrs } from './primitives.ts'

export interface ItemContentBeforeProps extends BeforeProps {}

/**
 * 承载前置指示器。
 *
 * @element div
 */
export function ItemContentBefore(props: ItemContentBeforeProps) {
  return <Before {...partAttrs.before} {...props} />
}

ItemContentBefore.displayName = 'ItemContentBefore'
