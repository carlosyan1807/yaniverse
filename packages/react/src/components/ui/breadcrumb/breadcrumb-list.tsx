'use client'

import type { ListProps } from './primitives.ts'
import { List, partAttrs } from './primitives.ts'

export interface BreadcrumbListProps extends ListProps {}

/** @element ol */
export function BreadcrumbList(props: BreadcrumbListProps) {
  return <List {...partAttrs.list} {...props} />
}

BreadcrumbList.displayName = 'BreadcrumbList'
