'use client'

import type { LeadingProps } from './primitives.ts'
import { Leading, partAttrs } from './primitives.ts'

export interface ComboboxLeadingProps extends LeadingProps {}

/**
 * 前置装饰区（图标等；注入 `data-combobox-leading`）。
 *
 * @element div
 */
export function ComboboxLeading(props: ComboboxLeadingProps) {
  return <Leading {...partAttrs.leading} {...props} />
}

ComboboxLeading.displayName = 'ComboboxLeading'
