'use client'

import type { EmptyProps } from './primitives.ts'
import { Empty, partAttrs, useSelectContext } from './primitives.ts'
export interface SelectEmptyProps extends EmptyProps {}

/**
 * 集合为空时渲染，否则不输出；可通过 `Select.Content` 的 `empty` 文案触发，
 * 也可独立组合。
 *
 * @element div
 */
export function SelectEmpty(props: SelectEmptyProps) {
  const { collection } = useSelectContext()
  if (collection.size === 0) {
    return <Empty {...partAttrs.empty} {...props} />
  }
  return null
}

SelectEmpty.displayName = 'SelectEmpty'
