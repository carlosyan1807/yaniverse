'use client'

import type { IndicatorProps } from './primitives.ts'
import { Indicator, partAttrs } from './primitives.ts'

export interface LinkIndicatorProps extends IndicatorProps {}

/**
 * 承载图标、徽标等内容；已自备标记位时不再自动注入外链图标。
 *
 * @element span
 */
export function LinkIndicator(props: LinkIndicatorProps) {
  return <Indicator {...partAttrs.indicator} {...props} />
}

LinkIndicator.displayName = 'LinkIndicator'
