'use client'

import { IconChevronRight } from '#/components/icons/index.ts'

import type { BranchTriggerProps } from './primitives.ts'
import { BranchTrigger } from './primitives.ts'

export interface TreeViewBranchTriggerProps extends BranchTriggerProps {}

/**
 * 分支行开合按钮（行首，chevron 语义正位）。
 *
 * 缺省内容 `<IconChevronRight />`，挂 zag `data-state` 转角（recipe `branchTrigger` 槽）。
 * 开合职能原先寄于 BranchIndicator（chakra 遗产）——现 Indicator 双件统一为
 * 选中底（`absolute inset-0`，调用方按需拼），开合归 Trigger。
 *
 * @param props - TreeViewBranchTriggerProps
 * @returns 开合按钮元素
 * @example
 * <TreeView.BranchControl>
 *   <TreeView.BranchTrigger />
 *   <ItemContent leading={<IconFolder />}>文件夹</ItemContent>
 * </TreeView.BranchControl>
 *
 * @element div
 */
export function TreeViewBranchTrigger({ children, ...rest }: TreeViewBranchTriggerProps) {
  return <BranchTrigger {...rest}>{children ?? <IconChevronRight />}</BranchTrigger>
}

TreeViewBranchTrigger.displayName = 'TreeViewBranchTrigger'
