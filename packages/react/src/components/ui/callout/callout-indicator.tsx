'use client'

import type { ReactNode } from 'react'

import { IconAlertCircle, IconAlertTriangle, IconCircleCheck, IconInfoCircle } from '#/components/icons/index.ts'

import type { IndicatorProps } from './primitives.ts'
import { Indicator, partAttrs, useStyleContext } from './primitives.ts'

export interface CalloutIndicatorProps extends IndicatorProps {}

const defaultIndicators = {
  neutral: <IconInfoCircle />,
  info: <IconInfoCircle />,
  warning: <IconAlertTriangle />,
  success: <IconCircleCheck />,
  danger: <IconAlertCircle />,
} as const satisfies Record<NonNullable<IndicatorProps['intent']>, ReactNode>

/**
 * 内容由 `children` 决定，不限于图标；不传时按 `intent` 显示内置图形。
 *
 * @element div
 */
export function CalloutIndicator({ children, intent, ...rest }: CalloutIndicatorProps) {
  const { variantProps } = useStyleContext()
  const resolved = intent ?? variantProps.intent ?? 'neutral'

  return (
    <Indicator {...partAttrs.indicator} {...rest}>
      {children ?? defaultIndicators[resolved]}
    </Indicator>
  )
}

CalloutIndicator.displayName = 'CalloutIndicator'
