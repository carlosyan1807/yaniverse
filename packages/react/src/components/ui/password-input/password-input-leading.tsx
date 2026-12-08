'use client'

import type { LeadingProps } from './primitives.ts'
import { Leading, partAttrs } from './primitives.ts'

export interface PasswordInputLeadingProps extends LeadingProps {}

/** @element div */
export function PasswordInputLeading(props: PasswordInputLeadingProps) {
  return <Leading {...partAttrs.leading} {...props} />
}

PasswordInputLeading.displayName = 'PasswordInputLeading'
