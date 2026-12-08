'use client'

import type { TrailingProps } from './primitives.ts'
import { partAttrs, Trailing } from './primitives.ts'

export interface ComboboxTrailingProps extends TrailingProps {}

/**
 * 后置装饰区（图标、单位文本等；注入 `data-combobox-trailing`）。
 *
 * @element div
 */
export function ComboboxTrailing(props: ComboboxTrailingProps) {
  return <Trailing {...partAttrs.trailing} {...props} />
}

ComboboxTrailing.displayName = 'ComboboxTrailing'
