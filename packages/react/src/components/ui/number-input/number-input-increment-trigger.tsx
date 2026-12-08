'use client'

import { IconPlus } from '#/components/icons/index.ts'

import type { IncrementTriggerProps } from './primitives.ts'
import { IncrementTrigger } from './primitives.ts'

export interface NumberInputIncrementTriggerProps extends IncrementTriggerProps {}

/**
 * 不传 children 时显示加号图标。
 *
 * @element button
 */

export function NumberInputIncrementTrigger({ children, ...rest }: NumberInputIncrementTriggerProps) {
  return <IncrementTrigger {...rest}>{children ?? <IconPlus />}</IncrementTrigger>
}

NumberInputIncrementTrigger.displayName = 'NumberInputIncrementTrigger'
