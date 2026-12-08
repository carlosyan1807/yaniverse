'use client'

import { dataAttr } from '#/components/shared/index.ts'

import type { CellProps } from './primitives.ts'
import { Cell, partAttrs } from './primitives.ts'
import type { TableSortDirection } from './table-sort-indicator.tsx'

export interface TableCellProps extends CellProps {
  /**
   * 所在列的排序方向（renderer 注入）：落 `data-sorted`（值型 `asc`/`desc`，未排序不落）。
   * 描述性属性；整列背景由 `highlight` 驱动。
   */
  sorted?: TableSortDirection | undefined
  /** 所在列是否过滤（renderer 注入）：落 `data-filtered`；描述性属性 */
  filtered?: boolean | undefined
  /**
   * 列级强调开关：落 `data-column-highlighted`，驱动列强调样式。
   */
  highlight?: boolean | undefined
}

/**
 * 将 `sorted` / `filtered` / `pinned` / `highlight` 映射为对应 `data-*` 属性；
 * 显式传入同名属性时覆盖本层默认。
 *
 * @element td
 */
export function TableCell({ sorted, filtered, highlight, pinned, ...props }: TableCellProps) {
  return (
    <Cell
      {...partAttrs.cell}
      pinned={pinned}
      data-pinned={pinned || undefined}
      data-sorted={sorted || undefined}
      data-filtered={dataAttr(filtered)}
      data-column-highlighted={dataAttr(highlight)}
      {...props}
    />
  )
}

TableCell.displayName = 'TableCell'
