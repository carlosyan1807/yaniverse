'use client'

import type { TitleProps } from './primitives.ts'
import { partAttrs, Title } from './primitives.ts'

export interface CardTitleProps extends TitleProps {}

/** @element h3 */
export function CardTitle(props: CardTitleProps) {
  return <Title {...partAttrs.title} {...props} />
}

CardTitle.displayName = 'CardTitle'
