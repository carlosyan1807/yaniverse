'use client'

import type { LabelProps } from './primitives.ts'
import { Label, partAttrs } from './primitives.ts'
export interface ChipLabelProps extends LabelProps {}

/**
 * 注入 `data-chip-label`，可用于样式选择。
 *
 * @element span
 */
export function ChipLabel(props: ChipLabelProps) {
  return <Label {...partAttrs.label} {...props} />
}

ChipLabel.displayName = 'ChipLabel'
