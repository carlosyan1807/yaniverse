'use client'

import type { RootProps } from './primitives.ts'
import { partAttrs, Root } from './primitives.ts'

export interface ItemContentRootProps extends RootProps {}

/**
 * 提供样式上下文与五区布局。
 *
 * @element div
 */
export function ItemContentRoot(props: ItemContentRootProps) {
  return <Root {...partAttrs.root} {...props} />
}

ItemContentRoot.displayName = 'ItemContentRoot'
