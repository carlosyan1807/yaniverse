'use client'

import type { ContentProps } from './primitives.ts'
import { Content, partAttrs } from './primitives.ts'

export interface ItemContentContentProps extends ContentProps {}

/**
 * 承载标题与描述。
 *
 * @element div
 */
export function ItemContentContent(props: ItemContentContentProps) {
  return <Content {...partAttrs.content} {...props} />
}

ItemContentContent.displayName = 'ItemContentContent'
