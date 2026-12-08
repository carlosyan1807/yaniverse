'use client'

import type { RootProps } from './primitives.ts'
import { partAttrs, Root } from './primitives.ts'

export interface DividerRootProps extends RootProps {}

/**
 * 分隔线根节点（注入 `data-divider-root`）。
 *
 * @element div
 */
export function DividerRoot(props: DividerRootProps) {
  return <Root {...partAttrs.root} {...props} />
}

DividerRoot.displayName = 'DividerRoot'
