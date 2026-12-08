'use client'

import type { FooterProps } from './primitives.ts'
import { Footer, partAttrs } from './primitives.ts'

export interface CardFooterProps extends FooterProps {}

/** @element div */
export function CardFooter(props: CardFooterProps) {
  return <Footer {...partAttrs.footer} {...props} />
}

CardFooter.displayName = 'CardFooter'
