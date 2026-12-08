'use client'

import type { RootProps } from './primitives.ts'
import { partAttrs, Root } from './primitives.ts'

export interface KbdRootProps extends RootProps {}

/**
 * 只负责键帽样式，不解析键名；自定义内容可绕过查表。
 *
 * @element kbd
 */
export function KbdRoot(props: KbdRootProps) {
  return <Root {...partAttrs.root} {...props} />
}

KbdRoot.displayName = 'KbdRoot'
