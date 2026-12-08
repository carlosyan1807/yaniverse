'use client'

import type { ReactNode } from 'react'

import { collapsibleRecipe } from '@yaniverse/design/recipes'

import { useCollapsible } from '#/components/ui/collapsible/index.ts'
import { warning } from '#/utils/warning.ts'

import { useTableExpansionContext } from './context.ts'
import type { TableCellProps } from './table-cell.tsx'
import { TableCell } from './table-cell.tsx'
import { TableRow } from './table-row.tsx'

// 详情内容槽类名；与 ui/collapsible 的 Content 同款。
const detailContentClassName = collapsibleRecipe().content()

/**
 * 详情行 props。
 *
 * 输出 `tr[data-detail] > td[colSpan] > div[collapsible] > children`；
 * 底衬色与去衬垫由 `tr[data-detail]` 驱动。
 */
export interface TableExpandableContentProps {
  /** 展开键（须与 `Table.Row[rowId]` 同值） */
  rowId: string
  /** 详情格横跨列数（data-table 传可见叶子列数） */
  colSpan: number
  /** 详情内容；衬垫由应用层自行处理。 */
  children: ReactNode
  /** 详情 td 透传（density 等；行态与 `p-0` 由 `tr[data-detail]` 内置不可盖） */
  cellProps?: Omit<TableCellProps, 'colSpan'> | undefined
}

/**
 * 展开时显示跨列详情内容，收起后保留 DOM；必须位于启用展开的
 * `Table.Content` 内，否则不渲染并给出开发期提示。
 *
 * @element tr
 */
export function TableExpandableContent({ rowId, colSpan, children, cellProps }: TableExpandableContentProps) {
  const accordion = useTableExpansionContext()
  const open = accordion === null ? false : accordion.getItemState({ value: rowId }).expanded
  const collapsible = useCollapsible({ open, lazyMount: true })

  if (accordion === null) {
    warning('Table.ExpandableContent', '须挂载于启用展开的 Table.Content 内。')
    return null
  }

  // vendor data 键（data-scope/part/disabled/focus）不在 React element 类型上，
  // 经 Record 中转剥离；role/hidden 同剥（tr 语义 / 瞬切被 visible 替代）
  const {
    role: _dropRole,
    'data-scope': _dropScope,
    'data-part': _dropPart,
    hidden: _dropHidden,
    'data-disabled': _dropDisabled,
    'data-focus': _dropFocus,
    ...contentTrProps
  } = accordion.getItemContentProps({ value: rowId }) as unknown as Record<string, unknown>

  return (
    <TableRow data-detail hidden={!collapsible.visible} {...contentTrProps}>
      <TableCell colSpan={colSpan} {...cellProps}>
        <div {...collapsible.getContentProps()} className={detailContentClassName}>
          {collapsible.isUnmounted ? null : children}
        </div>
      </TableCell>
    </TableRow>
  )
}

TableExpandableContent.displayName = 'TableExpandableContent'
