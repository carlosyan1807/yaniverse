'use client'

import type { ContentProps } from './primitives.ts'
import { Content, partAttrs } from './primitives.ts'

export interface CalloutContentProps extends ContentProps {}

/**
 * 容纳标题与描述。
 *
 * @element div
 */
export function CalloutContent(props: CalloutContentProps) {
  return <Content {...partAttrs.content} {...props} />
}

CalloutContent.displayName = 'CalloutContent'
