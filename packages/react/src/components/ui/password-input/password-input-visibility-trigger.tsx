'use client'

import { PasswordInputIndicator } from './password-input-indicator.tsx'
import type { VisibilityTriggerProps } from './primitives.ts'
import { VisibilityTrigger } from './primitives.ts'

export interface PasswordInputVisibilityTriggerProps extends VisibilityTriggerProps {}

/** @element button */

export function PasswordInputVisibilityTrigger({ children, ...rest }: PasswordInputVisibilityTriggerProps) {
  return <VisibilityTrigger {...rest}>{children ?? <PasswordInputIndicator />}</VisibilityTrigger>
}

PasswordInputVisibilityTrigger.displayName = 'PasswordInputVisibilityTrigger'
