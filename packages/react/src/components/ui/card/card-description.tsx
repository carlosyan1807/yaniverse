'use client'

import type { DescriptionProps } from './primitives.ts'
import { Description, partAttrs } from './primitives.ts'

export interface CardDescriptionProps extends DescriptionProps {}

/** @element p */
export function CardDescription(props: CardDescriptionProps) {
  return <Description {...partAttrs.description} {...props} />
}

CardDescription.displayName = 'CardDescription'
