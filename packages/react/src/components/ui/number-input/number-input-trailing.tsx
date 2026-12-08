'use client'

import type { TrailingProps } from './primitives.ts'
import { partAttrs, Trailing } from './primitives.ts'

export interface NumberInputTrailingProps extends TrailingProps {}

/** @element div */
export function NumberInputTrailing(props: NumberInputTrailingProps) {
  return <Trailing {...partAttrs.trailing} {...props} />
}

NumberInputTrailing.displayName = 'NumberInputTrailing'
