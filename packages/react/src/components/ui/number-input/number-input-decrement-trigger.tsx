'use client'

import { IconMinus } from '#/components/icons/index.ts'

import type { DecrementTriggerProps } from './primitives.ts'
import { DecrementTrigger } from './primitives.ts'

export interface NumberInputDecrementTriggerProps extends DecrementTriggerProps {}

/**
 * 不传 children 时显示减号图标。
 *
 * @element button
 */

export function NumberInputDecrementTrigger({ children, ...rest }: NumberInputDecrementTriggerProps) {
  return <DecrementTrigger {...rest}>{children ?? <IconMinus />}</DecrementTrigger>
}

NumberInputDecrementTrigger.displayName = 'NumberInputDecrementTrigger'
