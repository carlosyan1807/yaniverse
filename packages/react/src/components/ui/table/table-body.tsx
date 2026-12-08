'use client'

import type { BodyProps } from './primitives.ts'
import { Body, partAttrs } from './primitives.ts'

export interface TableBodyProps extends BodyProps {}

/** @element tbody */
export function TableBody(props: TableBodyProps) {
  return <Body {...partAttrs.body} {...props} />
}

TableBody.displayName = 'TableBody'
