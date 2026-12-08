'use client'

import type { FooterProps } from './primitives.ts'
import { Footer, partAttrs } from './primitives.ts'

export interface TableFooterProps extends FooterProps {}

/** @element tfoot */
export function TableFooter(props: TableFooterProps) {
  return <Footer {...partAttrs.footer} {...props} />
}

TableFooter.displayName = 'TableFooter'
