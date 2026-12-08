'use client'

import type { CaptionProps } from './primitives.ts'
import { Caption, partAttrs } from './primitives.ts'

export interface TableCaptionProps extends CaptionProps {}

/** @element caption */
export function TableCaption(props: TableCaptionProps) {
  return <Caption {...partAttrs.caption} {...props} />
}

TableCaption.displayName = 'TableCaption'
