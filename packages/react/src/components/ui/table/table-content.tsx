'use client'

import { useAccordion } from '#/components/ui/accordion/index.ts'

import type { TableRevealVisibility } from './context.ts'
import { TableExpansionContext, TableRevealVisibilityContext } from './context.ts'
import type { ContentProps } from './primitives.ts'
import { Content, partAttrs } from './primitives.ts'

export interface TableContentProps extends ContentProps {
  /** 受控展开键集，与 `onExpandedChange` 配对。 */
  expandedValue?: string[] | undefined
  /** 非受控初始展开键集。 */
  defaultExpandedValue?: string[] | undefined
  /** 展开键集变化回调。 */
  onExpandedChange?: ((value: string[]) => void) | undefined
  /**
   * 列头悬浮控件的默认显隐策略；列或单个控件可覆盖。
   * @defaultValue `'auto'`
   */
  revealVisibility?: TableRevealVisibility | undefined
}

/**
 * 展开三 props 任一存在时启用行展开，由 `Table.Row`、`Table.ExpandTrigger`
 * 与 `Table.ExpandableContent` 协作；`revealVisibility` 控制列头悬浮控件的
 * 默认显隐。
 *
 * @element table
 */
export function TableContent({
  expandedValue,
  defaultExpandedValue,
  onExpandedChange,
  revealVisibility,
  ...props
}: TableContentProps) {
  const accordion = useAccordion({
    value: expandedValue,
    defaultValue: defaultExpandedValue,
    onValueChange: (details) => onExpandedChange?.(details.value),
    multiple: true,
  })
  const hasExpansion =
    expandedValue !== undefined || defaultExpandedValue !== undefined || onExpandedChange !== undefined
  const content = <Content {...partAttrs.content} {...props} />
  const revealScoped = (
    <TableRevealVisibilityContext value={revealVisibility ?? 'auto'}>{content}</TableRevealVisibilityContext>
  )
  if (!hasExpansion) return revealScoped
  return <TableExpansionContext value={accordion}>{revealScoped}</TableExpansionContext>
}

TableContent.displayName = 'TableContent'
