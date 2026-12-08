'use client'

import type { SeparatorProps } from './primitives.ts'
import { partAttrs, Separator } from './primitives.ts'

export interface KbdSeparatorProps extends SeparatorProps {}

/**
 * 显式使用后由调用方接管整组分隔符。
 *
 * @element span
 */
export function KbdSeparator(props: KbdSeparatorProps) {
  return <Separator {...partAttrs.separator} {...props} />
}

KbdSeparator.displayName = 'KbdSeparator'
