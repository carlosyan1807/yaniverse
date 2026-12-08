'use client'

import type { TrailingProps } from './primitives.ts'
import { partAttrs, Trailing } from './primitives.ts'

export interface PasswordInputTrailingProps extends TrailingProps {}

/** @element div */
export function PasswordInputTrailing(props: PasswordInputTrailingProps) {
  return <Trailing {...partAttrs.trailing} {...props} />
}

PasswordInputTrailing.displayName = 'PasswordInputTrailing'
