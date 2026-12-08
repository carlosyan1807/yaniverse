'use client'

import type { IndicatorProps } from './primitives.ts'
import { Indicator, partAttrs } from './primitives.ts'

export interface ToastIndicatorProps extends IndicatorProps {}

/**
 * 内容不限图标。
 *
 * @element span
 */
export function ToastIndicator({ children, ...rest }: ToastIndicatorProps) {
  return (
    <Indicator {...partAttrs.indicator} {...rest}>
      {children}
    </Indicator>
  )
}

ToastIndicator.displayName = 'ToastIndicator'
