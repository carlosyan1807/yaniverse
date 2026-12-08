'use client'

import type { UseAccordionReturn } from '#/components/ui/accordion/index.ts'
import { createContext } from '#/utils/create-context.ts'

import type { TableSortDirection } from './table-sort-indicator.tsx'

/**
 * 表格展开态通道（Context 对象内部用，读 hook 进公共面）。
 *
 * ark accordion 不导 DOM-less Provider（只有 render-prop `AccordionContext` +
 * 会抛的 `useAccordionContext`），`Table.Content` 自建本 context 壳承载
 * `useAccordion` 返回值，供 `Table.Row` / `Table.ExpandTrigger` /
 * `Table.ExpandableContent` 消费。
 *
 * 缺席（null）= 普通表（Content 未传展开三 props），消费点据此退化。
 */
export const [TableExpansionContext, useTableExpansionContext] = createContext<UseAccordionReturn | null>({
  name: 'TableExpansion',
  strict: false,
  defaultValue: null,
})

/** Reveal 显隐策略：`auto` 跟随 hover/focus，`always` 常显 */
export type TableRevealVisibility = 'auto' | 'always'

/**
 * 表级 Reveal 默认值（Context 对象内部用，读 hook 进公共面）。
 *
 * 挂 `Table.Content` 而非 Root：双表同 Root 时各自命名空间不串；只承载静态
 * 默认值，不进入高频展开态通道。
 */
export const [TableRevealVisibilityContext, useTableRevealVisibilityContext] = createContext<TableRevealVisibility>({
  name: 'TableRevealVisibility',
  strict: false,
  defaultValue: 'auto',
})

/** 单列状态：排序/过滤/highlight 与 Reveal 注册（每列一个，只影响本列） */
export interface TableColumnHeaderContextValue {
  /** 当前列排序方向；`false` 表示未排序 */
  sorted: TableSortDirection
  /** 当前列是否过滤 */
  filtered: boolean
  /** 当前列是否有列级强调（排序/过滤/应用自定义态由 renderer 判定） */
  highlighted: boolean
  /** 子件挂载时登记；返回注销函数 */
  registerReveal: () => () => void
  /** 表级默认与列级配置解析后的生效值 */
  revealVisibility: TableRevealVisibility
}

export const [TableColumnHeaderContext, useTableColumnHeaderContext] = createContext<TableColumnHeaderContextValue>({
  name: 'TableColumnHeader',
})
