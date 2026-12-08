'use client'

import type { HeaderProps } from './primitives.ts'
import { Header, partAttrs } from './primitives.ts'

export interface TableHeaderProps extends HeaderProps {}

/**
 * sticky 基准为滚动 viewport。
 *
 * @element thead
 */
export function TableHeader(props: TableHeaderProps) {
  return <Header {...partAttrs.header} {...props} />
}

TableHeader.displayName = 'TableHeader'
