'use client'

import type { Ref } from 'react'
import { useCallback, useMemo, useState } from 'react'

import { dataAttr } from '#/components/shared/index.ts'

import type { TableRevealVisibility } from './context.ts'
import { TableColumnHeaderContext, useTableRevealVisibilityContext } from './context.ts'
import type { ColumnHeaderProps } from './primitives.ts'
import { ColumnHeader, partAttrs } from './primitives.ts'
import type { TableSortDirection } from './table-sort-indicator.tsx'

export interface TableColumnHeaderProps extends ColumnHeaderProps {
  /** 列宽（px），纯渲染；宽度状态与调宽手势由消费方管理。 */
  width?: number | undefined
  /**
   * 该列是否可排序：决定 `aria-sort` 是否输出。
   * 可排序列恒输出（未排时 `none`）；不可排序列不输出（ARIA 要求）。
   */
  sortable?: boolean | undefined
  /** 排序方向：与 `Table.SortIndicator` 同源，一个值同时驱图标与语义 */
  sorted?: TableSortDirection | undefined
  /** 当前列是否过滤；落 `data-filtered`，列级容器自动继承 */
  filtered?: boolean | undefined
  /**
   * 列级强调开关：落 `data-column-highlighted`，驱动单列强调样式。
   */
  highlight?: boolean | undefined
  /**
   * 本列 Reveal 默认值；缺席继承 `Table.Content` 的 `revealVisibility`。
   * 显式 `auto` 可覆盖表级 `always`。
   */
  revealVisibility?: TableRevealVisibility | undefined
  /**
   * 透传 `th` 的 ref，供拖拽排序或应用层量测使用。
   * 使用 `HTMLTableCellElement`，避免 `HTMLTableHeaderCellElement` 的弃用标记。
   */
  ref?: Ref<HTMLTableCellElement | null> | undefined
}

/** `aria-sort` 映射：可排序列恒输出（未排 = `none`），不可排序列不输出 */
function ariaSortOf(sortable: boolean | undefined, sorted: TableSortDirection | undefined) {
  if (sortable !== true) return undefined
  if (sorted === 'asc') return 'ascending' as const
  if (sorted === 'desc') return 'descending' as const
  return 'none' as const
}

/**
 * 纯渲染：输出 `aria-sort`、列宽、pinned 与排序/过滤/强调状态；
 * 不持有宽度状态，也不绑定调宽手势。
 *
 * @element th
 */
export function TableColumnHeader({
  width,
  sortable,
  sorted,
  filtered,
  highlight,
  revealVisibility,
  pinned,
  style,
  children,
  tabIndex,
  ...props
}: TableColumnHeaderProps) {
  const tableRevealVisibility = useTableRevealVisibilityContext()
  const [revealCount, setRevealCount] = useState(0)
  const registerReveal = useCallback(() => {
    setRevealCount((count) => count + 1)
    return () => setRevealCount((count) => Math.max(0, count - 1))
  }, [])
  const effectiveRevealVisibility = revealVisibility ?? tableRevealVisibility
  const headerContext = useMemo(
    () => ({
      sorted: sorted ?? false,
      filtered: filtered ?? false,
      highlighted: highlight ?? false,
      registerReveal,
      revealVisibility: effectiveRevealVisibility,
    }),
    [sorted, filtered, highlight, registerReveal, effectiveRevealVisibility],
  )
  const hasReveal = revealCount > 0

  return (
    <TableColumnHeaderContext value={headerContext}>
      <ColumnHeader
        {...partAttrs.columnHeader}
        aria-sort={ariaSortOf(sortable, sorted)}
        pinned={pinned}
        data-pinned={pinned || undefined}
        data-sorted={sorted || undefined}
        data-filtered={dataAttr(filtered)}
        data-column-highlighted={dataAttr(highlight)}
        data-reveal-visibility={effectiveRevealVisibility}
        {...props}
        tabIndex={tabIndex ?? (hasReveal ? 0 : undefined)}
        style={{ ...(width !== undefined ? { width } : {}), ...style }}>
        {children}
      </ColumnHeader>
    </TableColumnHeaderContext>
  )
}

TableColumnHeader.displayName = 'TableColumnHeader'
