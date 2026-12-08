'use client'

import type { BranchIndentGuideProps } from './primitives.ts'
import { BranchIndentGuide } from './primitives.ts'

export interface TreeViewBranchIndentGuideProps extends BranchIndentGuideProps {}

/**
 * 缩进引导线：纯装饰件——`aria-hidden="true"` **后写固定**（machine props/rest 均不可
 * 覆盖）：引导线是结构性装饰，进 a11y tree 只会以 generic 节点污染 `role=group`
 * 容器的子级列表（chrome devtools 实测可见）。zag 的 `getBranchIndentGuideProps`
 * 不带 aria 属性，由本件补齐。
 *
 * @element div
 */
export function TreeViewBranchIndentGuide(props: TreeViewBranchIndentGuideProps) {
  return <BranchIndentGuide aria-hidden="true" {...props} />
}

TreeViewBranchIndentGuide.displayName = 'TreeViewBranchIndentGuide'
