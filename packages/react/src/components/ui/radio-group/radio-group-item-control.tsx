'use client'

import { IconPointFilled } from '#/components/icons/index.ts'

import type { ItemControlProps } from './primitives.ts'
import { ItemControl } from './primitives.ts'

export interface RadioGroupItemControlProps extends ItemControlProps {}

/** @element div */
export function RadioGroupItemControl({ children, ...rest }: RadioGroupItemControlProps) {
  return <ItemControl {...rest}>{children ?? <IconPointFilled />}</ItemControl>
}
