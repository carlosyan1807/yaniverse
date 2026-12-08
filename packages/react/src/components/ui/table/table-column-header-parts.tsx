'use client'

import { useEffect } from 'react'

import { dataAttr } from '#/components/shared/index.ts'

import type { TableRevealVisibility } from './context.ts'
import { useTableColumnHeaderContext } from './context.ts'
import type {
  ColumnHeaderAsideProps,
  ColumnHeaderContentProps,
  ColumnHeaderMainProps,
  ColumnHeaderRevealProps,
} from './primitives.ts'
import {
  ColumnHeaderAside,
  ColumnHeaderContent,
  ColumnHeaderMain,
  ColumnHeaderReveal,
  partAttrs,
} from './primitives.ts'

export interface TableColumnHeaderContentProps extends ColumnHeaderContentProps {}
export interface TableColumnHeaderMainProps extends ColumnHeaderMainProps {}
export interface TableColumnHeaderAsideProps extends ColumnHeaderAsideProps {}

export interface TableColumnHeaderRevealProps extends ColumnHeaderRevealProps {
  /** 缺席继承列头/表级默认；显式 `auto` 可覆盖表级 `always` */
  visibility?: TableRevealVisibility | undefined
}

/**
 * Main / Aside / Resizer 的父级；需显式组合。
 *
 * @element div
 */
export function TableColumnHeaderContent(props: TableColumnHeaderContentProps) {
  const header = useTableColumnHeaderContext()
  return (
    <ColumnHeaderContent
      {...partAttrs.columnHeaderContent}
      data-sorted={header.sorted || undefined}
      data-filtered={dataAttr(header.filtered)}
      data-column-highlighted={dataAttr(header.highlighted)}
      {...props}
    />
  )
}

/**
 * 占满剩余空间。
 *
 * @element div
 */
export function TableColumnHeaderMain(props: TableColumnHeaderMainProps) {
  const header = useTableColumnHeaderContext()
  return (
    <ColumnHeaderMain
      {...partAttrs.columnHeaderMain}
      data-sorted={header.sorted || undefined}
      data-filtered={dataAttr(header.filtered)}
      data-column-highlighted={dataAttr(header.highlighted)}
      {...props}
    />
  )
}

/**
 * 固定宽度的操作簇。
 *
 * @element div
 */
export function TableColumnHeaderAside(props: TableColumnHeaderAsideProps) {
  const header = useTableColumnHeaderContext()
  return (
    <ColumnHeaderAside
      {...partAttrs.columnHeaderAside}
      data-sorted={header.sorted || undefined}
      data-filtered={dataAttr(header.filtered)}
      data-column-highlighted={dataAttr(header.highlighted)}
      {...props}
    />
  )
}

/**
 * 隐藏时仍占宽；悬停、列头聚焦或内部菜单展开时显示。
 * `visibility="always"` 可强制常显；必须位于 `Table.ColumnHeader` 内。
 *
 * @element div
 */
export function TableColumnHeaderReveal({ visibility, ...props }: TableColumnHeaderRevealProps) {
  const header = useTableColumnHeaderContext()

  useEffect(() => header.registerReveal(), [header.registerReveal])

  const resolvedVisibility = visibility ?? header.revealVisibility

  return (
    <ColumnHeaderReveal
      {...partAttrs.columnHeaderReveal}
      data-sorted={header.sorted || undefined}
      data-filtered={dataAttr(header.filtered)}
      data-column-highlighted={dataAttr(header.highlighted)}
      data-visibility={resolvedVisibility}
      {...props}
    />
  )
}

TableColumnHeaderContent.displayName = 'TableColumnHeaderContent'
TableColumnHeaderMain.displayName = 'TableColumnHeaderMain'
TableColumnHeaderAside.displayName = 'TableColumnHeaderAside'
TableColumnHeaderReveal.displayName = 'TableColumnHeaderReveal'
