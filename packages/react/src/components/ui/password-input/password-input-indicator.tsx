'use client'

import { IconEye, IconEyeClosed } from '#/components/icons/index.ts'

import type { IndicatorProps } from './primitives.ts'
import { Indicator } from './primitives.ts'

export interface PasswordInputIndicatorProps extends IndicatorProps {}

/** @element span */

export function PasswordInputIndicator({ children, fallback, ...rest }: PasswordInputIndicatorProps) {
  return (
    <Indicator fallback={fallback ?? <IconEyeClosed />} {...rest}>
      {children ?? <IconEye />}
    </Indicator>
  )
}

PasswordInputIndicator.displayName = 'PasswordInputIndicator'
