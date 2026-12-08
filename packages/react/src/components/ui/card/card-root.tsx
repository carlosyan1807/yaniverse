'use client'

import type { RootProps } from './primitives.ts'
import { partAttrs, Root } from './primitives.ts'

export interface CardRootProps extends RootProps {}

/** @element div */
export function CardRoot(props: CardRootProps) {
  return <Root {...partAttrs.root} {...props} />
}

CardRoot.displayName = 'CardRoot'
