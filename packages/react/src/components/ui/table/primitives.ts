'use client'

import { ark } from '@ark-ui/react/factory'
import type { ComponentProps } from 'react'

import { tableRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

/** Table primitives：recipe part 的薄绑定（root / content / caption / header / columnHeader / row / body / cell / footer / sortIndicator×3 / empty / loading）。无行为语义，行为件见 table-*.tsx。 */
const { withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(tableRecipe, { name: 'Table' })

export interface RootProps extends ComponentProps<typeof Root> {}

export interface ContentProps extends ComponentProps<typeof Content> {}

export interface CaptionProps extends ComponentProps<typeof Caption> {}

export interface HeaderProps extends ComponentProps<typeof Header> {}

export interface ColumnHeaderProps extends ComponentProps<typeof ColumnHeader> {}

export interface ColumnHeaderContentProps extends ComponentProps<typeof ColumnHeaderContent> {}

export interface ColumnHeaderMainProps extends ComponentProps<typeof ColumnHeaderMain> {}

export interface ColumnHeaderAsideProps extends ComponentProps<typeof ColumnHeaderAside> {}

export interface ColumnHeaderRevealProps extends ComponentProps<typeof ColumnHeaderReveal> {}

export interface RowProps extends ComponentProps<typeof Row> {}

export interface BodyProps extends ComponentProps<typeof Body> {}

export interface CellProps extends ComponentProps<typeof Cell> {}

export interface FooterProps extends ComponentProps<typeof Footer> {}

export interface SortIndicatorProps extends ComponentProps<typeof SortIndicator> {}

export interface SortIndicatorAscProps extends ComponentProps<typeof SortIndicatorAsc> {}

export interface SortIndicatorDescProps extends ComponentProps<typeof SortIndicatorDesc> {}

export interface EmptyProps extends ComponentProps<typeof Empty> {}

export interface EmptyCellProps extends ComponentProps<typeof EmptyCell> {}

export interface EmptyContentProps extends ComponentProps<typeof EmptyContent> {}

export interface LoadingProps extends ComponentProps<typeof Loading> {}

export const Root = withProvider(ark.div, 'root')

export const Content = withContext(ark.table, 'content')

export const Caption = withContext(ark.caption, 'caption')

export const Header = withContext(ark.thead, 'header')

export const ColumnHeader = withContext(ark.th, 'columnHeader')

export const ColumnHeaderContent = withContext(ark.div, 'columnHeaderContent')

export const ColumnHeaderMain = withContext(ark.div, 'columnHeaderMain')

export const ColumnHeaderAside = withContext(ark.div, 'columnHeaderAside')

export const ColumnHeaderReveal = withContext(ark.div, 'columnHeaderReveal')

export const Row = withContext(ark.tr, 'row')

export const Body = withContext(ark.tbody, 'body')

export const Cell = withContext(ark.td, 'cell')

export const Footer = withContext(ark.tfoot, 'footer')

export const SortIndicator = withContext(ark.span, 'sortIndicator')
export const SortIndicatorAsc = withContext(ark.span, 'sortIndicatorAsc')
export const SortIndicatorDesc = withContext(ark.span, 'sortIndicatorDesc')

export const Empty = withContext(ark.tbody, 'empty')
export const EmptyCell = withContext(ark.td, 'emptyCell')
export const EmptyContent = withContext(ark.div, 'emptyContent')
export const Loading = withContext(ark.div, 'loading')

export const partAttrs = createPartAttrs(tableRecipe, 'table')

export { usePartProps, useStyleContext }
