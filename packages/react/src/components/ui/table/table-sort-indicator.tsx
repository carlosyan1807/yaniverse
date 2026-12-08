'use client'

import type { ReactNode } from 'react'

import { IconChevronDown, IconChevronUp } from '#/components/icons/index.ts'
import { dataAttr } from '#/components/shared/index.ts'

import type { SortIndicatorAscProps, SortIndicatorDescProps, SortIndicatorProps } from './primitives.ts'
import { partAttrs, SortIndicator, SortIndicatorAsc, SortIndicatorDesc } from './primitives.ts'

/**
 * 排序方向（`false` = 未排序）。
 *
 * `false` 不是 `undefined`——对齐 tanstack `Column.getIsSorted()` 的返回契约，
 * 消费方可零转换直传（data-table 即如此）。
 */
export type TableSortDirection = false | 'asc' | 'desc'

export interface TableSortIndicatorProps extends Omit<SortIndicatorProps, 'children'> {
  /** 当前列排序方向 */
  sorted: TableSortDirection
  /** 覆盖默认双箭头图标；覆盖件应继承 `currentColor`。 */
  icons?: { asc?: ReactNode; desc?: ReactNode } | undefined
  /**
   * 自定义结构。传函数可拿到当前方向自行分支（单图标旋转 / 换形状）：
   *
   * ```tsx
   * <Table.SortIndicator sorted="asc">
   *   {(sorted) => (sorted === 'asc' ? <IconArrowUp /> : <IconArrowDown />)}
   * </Table.SortIndicator>
   * ```
   *
   * 传节点即完全接管（不再渲染默认双箭头）；缺席走默认双箭头。
   */
  children?: ReactNode | ((sorted: TableSortDirection) => ReactNode)
}

export interface TableSortIndicatorAscProps extends SortIndicatorAscProps {
  /** 当前排序方向（子件据此点亮自身：`sorted === 'asc'` 时落 `data-current`） */
  sorted?: TableSortDirection | undefined
}

export interface TableSortIndicatorDescProps extends SortIndicatorDescProps {
  /** 当前排序方向（子件据此点亮自身：`sorted === 'desc'` 时落 `data-current`） */
  sorted?: TableSortDirection | undefined
}

/**
 * 按 `sorted` 点亮。
 *
 * @element span
 */
export function TableSortIndicatorAsc({ sorted, ...rest }: TableSortIndicatorAscProps) {
  return <SortIndicatorAsc {...partAttrs.sortIndicatorAsc} data-current={dataAttr(sorted === 'asc')} {...rest} />
}

/**
 * 按 `sorted` 点亮。
 *
 * @element span
 */
export function TableSortIndicatorDesc({ sorted, ...rest }: TableSortIndicatorDescProps) {
  return <SortIndicatorDesc {...partAttrs.sortIndicatorDesc} data-current={dataAttr(sorted === 'desc')} {...rest} />
}

/**
 * 默认上下双 chevron 叠层，方向由 `sorted` 控制。
 *
 * 纯受控哑件：不拥有排序态，方向由消费方传入（data-table 经 tanstack 派发，
 * 独立使用方自管状态）。容器落 `data-sorted`（值型 `asc`/`desc`，未排序不落），
 * 子槽 `data-current`（presence 档：命中即当前方向，不产生 `"false"` 属性）。
 *
 * 三档用法：开箱（默认双箭头）/ `icons` 换图标 / `children` 完全接管（函数可拿 `sorted`）。
 *
 * **恒为装饰件**（容器 `aria-hidden="true"`，不提供关闭通道）：排序语义由宿主
 * `<th aria-sort>` 承担，指示器只表达视觉方向。需要交互（点箭头切方向、菜单等）
 * 时，由应用层在外面套 `<button>`，图标仍作其子节点渲染——这比在指示器内部开
 * 一个「可交互」开关更干净：开关一开，`aria-hidden` 就得移除，语义责任又回到
 * 组件内部，而组件并不知道宿主是否真的给了可访问名。
 *
 * @element span
 */
export function TableSortIndicator({ sorted, icons, children, ...rest }: TableSortIndicatorProps) {
  return (
    <SortIndicator {...partAttrs.sortIndicator} aria-hidden="true" data-sorted={sorted || undefined} {...rest}>
      {typeof children === 'function'
        ? children(sorted)
        : (children ?? (
            <>
              <TableSortIndicatorAsc sorted={sorted}>
                {icons?.asc ?? <IconChevronUp className="size-[1em]" />}
              </TableSortIndicatorAsc>
              <TableSortIndicatorDesc sorted={sorted}>
                {icons?.desc ?? <IconChevronDown className="size-[1em]" />}
              </TableSortIndicatorDesc>
            </>
          ))}
    </SortIndicator>
  )
}

TableSortIndicator.displayName = 'TableSortIndicator'
