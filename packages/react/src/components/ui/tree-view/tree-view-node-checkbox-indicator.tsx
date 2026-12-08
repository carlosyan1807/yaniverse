'use client'

import { IconCheck, IconMinus } from '#/components/icons/index.ts'

import type { NodeCheckboxIndicatorProps } from './primitives.ts'
import { NodeCheckboxIndicator } from './primitives.ts'

export interface TreeViewNodeCheckboxIndicatorProps extends NodeCheckboxIndicatorProps {}

/** @element span */
export function TreeViewNodeCheckboxIndicator({
  children,
  indeterminate = <IconMinus />,
  ...rest
}: TreeViewNodeCheckboxIndicatorProps) {
  return (
    <NodeCheckboxIndicator indeterminate={indeterminate} {...rest}>
      {children ?? <IconCheck />}
    </NodeCheckboxIndicator>
  )
}

TreeViewNodeCheckboxIndicator.displayName = 'TreeViewNodeCheckboxIndicator'
