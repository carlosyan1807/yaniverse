'use client'

import type { ContentProps } from './primitives.ts'
import { Content, partAttrs } from './primitives.ts'

export interface DividerContentProps extends ContentProps {}

/**
 * 中缝内容容器（注入 `data-divider-content`）。
 *
 * @element div
 */
export function DividerContent(props: DividerContentProps) {
  return <Content {...partAttrs.content} {...props} />
}

DividerContent.displayName = 'DividerContent'
