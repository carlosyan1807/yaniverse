'use client'

import { dataAttr } from '#/components/shared/index.ts'

import { useTableExpansionContext } from './context.ts'
import type { RowProps } from './primitives.ts'
import { partAttrs, Row } from './primitives.ts'

export interface TableRowProps extends RowProps {
  /** 展开键；缺省为普通行。 */
  rowId?: string | undefined
}

/**
 * `rowId` 存在且内容启用展开时，输出 `data-row-expanded` 供样式使用。
 *
 * @element tr
 */
export function TableRow({ rowId, ...props }: TableRowProps) {
  const accordion = useTableExpansionContext()
  const expanded =
    rowId === undefined || accordion === null ? undefined : accordion.getItemState({ value: rowId }).expanded
  return <Row {...partAttrs.row} data-row-expanded={dataAttr(expanded)} {...props} />
}

TableRow.displayName = 'TableRow'
