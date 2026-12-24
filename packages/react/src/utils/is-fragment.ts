import type { FragmentProps, ReactElement } from 'react'
import { Fragment, isValidElement } from 'react'

/** 判定节点是否为 React Fragment */
export function isFragment(node: unknown): node is ReactElement<FragmentProps> {
  return isValidElement(node) && node.type === Fragment
}
