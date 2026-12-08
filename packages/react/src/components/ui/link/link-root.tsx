'use client'

import type { RootProps } from './primitives.ts'
import { partAttrs, Root } from './primitives.ts'

export interface LinkRootProps extends RootProps {}

/**
 * 注入 `data-link-root` 样式钩子。
 *
 * @element a
 */
export function LinkRoot(props: LinkRootProps) {
  return <Root {...partAttrs.root} {...props} />
}

LinkRoot.displayName = 'LinkRoot'
