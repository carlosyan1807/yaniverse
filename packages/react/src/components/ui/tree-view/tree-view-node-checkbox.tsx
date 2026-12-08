'use client'

import type { ReactNode } from 'react'

import { runIfFn } from '@yaniverse/toolkit'

import type { NodeCheckboxProps, TreeViewNodeState } from './primitives.ts'
import { NodeCheckbox, useTreeViewNodeContext } from './primitives.ts'
import { TreeViewNodeCheckboxIndicator } from './tree-view-node-checkbox-indicator.tsx'

export interface TreeViewNodeCheckboxProps extends Omit<NodeCheckboxProps, 'children' | 'rounded'> {
  children?: ReactNode | ((nodeState: TreeViewNodeState) => ReactNode)
}

/** @element span */
export function TreeViewNodeCheckbox({ children, ...props }: TreeViewNodeCheckboxProps) {
  const nodeState = useTreeViewNodeContext()

  return (
    <NodeCheckbox {...props}>
      {children !== undefined ? runIfFn(children, nodeState) : <TreeViewNodeCheckboxIndicator />}
    </NodeCheckbox>
  )
}

TreeViewNodeCheckbox.displayName = 'TreeViewNodeCheckbox'
