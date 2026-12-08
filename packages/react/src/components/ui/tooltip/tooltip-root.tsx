'use client'

import type { RootProps } from './primitives.ts'
import { Root } from './primitives.ts'

export interface TooltipRootProps extends RootProps {}

/**
 * 默认 placement 为 top、gutter 为 8，可经 positioning 覆盖。
 *
 * @element none
 */
export function TooltipRoot({ positioning: positioningProp, ...rest }: TooltipRootProps) {
  const positioning = { placement: 'top', gutter: 8, ...positioningProp } as const
  return <Root positioning={positioning} {...rest} />
}

TooltipRoot.displayName = 'TooltipRoot'
