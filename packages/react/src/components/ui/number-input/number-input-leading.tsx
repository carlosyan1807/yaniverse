'use client'

import type { LeadingProps } from './primitives.ts'
import { Leading, partAttrs } from './primitives.ts'

export interface NumberInputLeadingProps extends LeadingProps {}

/** @element div */
export function NumberInputLeading(props: NumberInputLeadingProps) {
  return <Leading {...partAttrs.leading} {...props} />
}

NumberInputLeading.displayName = 'NumberInputLeading'
