'use client'

import type { TrailingProps } from './primitives.ts'
import { partAttrs, Trailing } from './primitives.ts'

export interface ItemContentTrailingProps extends TrailingProps {}

/**
 * 承载状态、快捷键或次级操作。
 *
 * @element div
 */
export function ItemContentTrailing(props: ItemContentTrailingProps) {
  return <Trailing {...partAttrs.trailing} {...props} />
}

ItemContentTrailing.displayName = 'ItemContentTrailing'
