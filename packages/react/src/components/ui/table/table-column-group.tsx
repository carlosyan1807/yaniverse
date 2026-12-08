'use client'

import type { ComponentProps } from 'react'

export interface TableColumnGroupProps extends ComponentProps<'colgroup'> {}

export interface TableColumnProps extends ComponentProps<'col'> {}

/**
 * 只做标签与 props 透传，不读表格上下文，也不参与列宽调整。
 * 列宽是显式输入；与 `<th>` 宽度二选一，不做双源合并。
 *
 * @element colgroup
 */
export function TableColumnGroup(props: TableColumnGroupProps) {
  return <colgroup {...props} />
}

/**
 * 宽度/语义由消费方显式给。
 *
 * @element col
 */
export function TableColumn(props: TableColumnProps) {
  return <col {...props} />
}

TableColumnGroup.displayName = 'TableColumnGroup'
TableColumn.displayName = 'TableColumn'
