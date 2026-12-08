type TableComponent = typeof TableRoot & {
  Root: typeof TableRoot
  Content: typeof TableContent
  Caption: typeof TableCaption
  Header: typeof TableHeader
  ColumnGroup: typeof TableColumnGroup
  Column: typeof TableColumn
  ColumnHeader: typeof TableColumnHeader
  ColumnHeaderContent: typeof TableColumnHeaderContent
  ColumnHeaderMain: typeof TableColumnHeaderMain
  ColumnHeaderAside: typeof TableColumnHeaderAside
  ColumnHeaderReveal: typeof TableColumnHeaderReveal
  ExpandTrigger: typeof TableExpandTrigger
  ExpandableContent: typeof TableExpandableContent
  Row: typeof TableRow
  Body: typeof TableBody
  Cell: typeof TableCell
  Footer: typeof TableFooter
  SortIndicator: typeof TableSortIndicator
  SortIndicatorAsc: typeof TableSortIndicatorAsc
  SortIndicatorDesc: typeof TableSortIndicatorDesc
  Empty: typeof TableEmpty
  Loading: typeof TableLoading
  displayName?: string | undefined
}

import { TableBody } from './table-body.tsx'
import { TableCaption } from './table-caption.tsx'
import { TableCell } from './table-cell.tsx'
import { TableColumn, TableColumnGroup } from './table-column-group.tsx'
import { TableColumnHeader } from './table-column-header.tsx'
import {
  TableColumnHeaderAside,
  TableColumnHeaderContent,
  TableColumnHeaderMain,
  TableColumnHeaderReveal,
} from './table-column-header-parts.tsx'
import { TableContent } from './table-content.tsx'
import { TableEmpty } from './table-empty.tsx'
import { TableExpandTrigger } from './table-expand-trigger.tsx'
import { TableExpandableContent } from './table-expandable-content.tsx'
import { TableFooter } from './table-footer.tsx'
import { TableHeader } from './table-header.tsx'
import { TableLoading } from './table-loading.tsx'
import { TableRoot } from './table-root.tsx'
import { TableRow } from './table-row.tsx'
import { TableSortIndicator, TableSortIndicatorAsc, TableSortIndicatorDesc } from './table-sort-indicator.tsx'

export const Table: TableComponent = Object.assign(TableRoot, {
  Root: TableRoot,
  Content: TableContent,
  Caption: TableCaption,
  Header: TableHeader,
  ColumnGroup: TableColumnGroup,
  Column: TableColumn,
  ColumnHeader: TableColumnHeader,
  ColumnHeaderContent: TableColumnHeaderContent,
  ColumnHeaderMain: TableColumnHeaderMain,
  ColumnHeaderAside: TableColumnHeaderAside,
  ColumnHeaderReveal: TableColumnHeaderReveal,
  ExpandTrigger: TableExpandTrigger,
  ExpandableContent: TableExpandableContent,
  Row: TableRow,
  Body: TableBody,
  Cell: TableCell,
  Footer: TableFooter,
  SortIndicator: TableSortIndicator,
  SortIndicatorAsc: TableSortIndicatorAsc,
  SortIndicatorDesc: TableSortIndicatorDesc,
  Empty: TableEmpty,
  Loading: TableLoading,
})

export { type TableRevealVisibility, useTableExpansionContext } from './context.ts'
export { type TableBodyProps } from './table-body.tsx'
export { type TableCaptionProps } from './table-caption.tsx'
export { type TableCellProps } from './table-cell.tsx'
export { type TableColumnGroupProps, type TableColumnProps } from './table-column-group.tsx'
export { type TableColumnHeaderProps } from './table-column-header.tsx'
export {
  type TableColumnHeaderAsideProps,
  type TableColumnHeaderContentProps,
  type TableColumnHeaderMainProps,
  type TableColumnHeaderRevealProps,
} from './table-column-header-parts.tsx'
export { type TableContentProps } from './table-content.tsx'
export { type TableEmptyProps } from './table-empty.tsx'
export { type TableExpandTriggerProps, type TableExpandTriggerState } from './table-expand-trigger.tsx'
export { type TableExpandableContentProps } from './table-expandable-content.tsx'
export { type TableFooterProps } from './table-footer.tsx'
export { type TableHeaderProps } from './table-header.tsx'
export { type TableLoadingProps } from './table-loading.tsx'
export { type TableRootProps, type TableRootProps as TableProps } from './table-root.tsx'
export { type TableRowProps } from './table-row.tsx'
export {
  type TableSortDirection,
  type TableSortIndicatorAscProps,
  type TableSortIndicatorDescProps,
  type TableSortIndicatorProps,
} from './table-sort-indicator.tsx'
export { type TableTranslations } from './translations.ts'
export {
  type UseTableColumnHeaderInteractionOptions,
  type UseTableColumnHeaderInteractionReturn,
  useTableColumnHeaderInteraction,
} from './use-table-column-header-interaction.ts'

export {
  TableBody,
  TableCaption,
  TableCell,
  TableColumn,
  TableColumnGroup,
  TableColumnHeader,
  TableColumnHeaderAside,
  TableColumnHeaderContent,
  TableColumnHeaderMain,
  TableColumnHeaderReveal,
  TableContent,
  TableEmpty,
  TableExpandableContent,
  TableExpandTrigger,
  TableFooter,
  TableHeader,
  TableLoading,
  TableRoot,
  TableRow,
  TableSortIndicator,
  TableSortIndicatorAsc,
  TableSortIndicatorDesc,
}
