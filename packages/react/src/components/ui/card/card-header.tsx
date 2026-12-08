'use client'

import type { HeaderProps } from './primitives.ts'
import { Header, partAttrs } from './primitives.ts'

export interface CardHeaderProps extends HeaderProps {}

/** @element div */
export function CardHeader(props: CardHeaderProps) {
  return <Header {...partAttrs.header} {...props} />
}

CardHeader.displayName = 'CardHeader'
