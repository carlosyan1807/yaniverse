'use client'

import type { ReactNode } from 'react'

import { EmptyBoxIllustration } from '#/components/illustrations.tsx'
import { useRootTranslations } from '#/components/shared/index.ts'

import type { EmptyProps } from './primitives.ts'
import { Empty, EmptyCell, EmptyContent, partAttrs } from './primitives.ts'
import { TableRow } from './table-row.tsx'
import { tableTranslations } from './translations.ts'

export interface TableEmptyProps extends EmptyProps {
  /** 占位列数（跨列居中；缺席不落 colSpan，单列表格可不传） */
  colSpan?: number | undefined
  /** 插画位（缺席内置空盒插画；传 ReactNode 自定义装饰，`null` = 纯文案空态） */
  decorator?: ReactNode | undefined
  /** 覆盖文案（缺省取文案表 `empty`：显式 children > ConfigProvider > 内建中文） */
  children?: EmptyProps['children']
}

/**
 * 必须渲染在 `<table>` 内；有数据或加载中是否渲染由消费方决定。
 * 默认文案优先级：显式 children > ConfigProvider > 内建中文。
 *
 * @element tbody
 *
 * @example
 * ```tsx
 * <Table.Content>
 *   <Table.Header />
 *   <Table.Body />
 *   {rows.length === 0 && !loading && <Table.Empty colSpan={columns.length} />}
 * </Table.Content>
 * ```
 */
export function TableEmpty({ colSpan, decorator, children, ...props }: TableEmptyProps) {
  const translations = useRootTranslations('table', tableTranslations)

  return (
    <Empty {...partAttrs.empty} {...props}>
      <TableRow>
        <EmptyCell {...partAttrs.emptyCell} colSpan={colSpan} data-empty="true">
          <EmptyContent {...partAttrs.emptyContent} role="status">
            {decorator === undefined ? <EmptyBoxIllustration className="w-24" /> : decorator}
            {children ?? translations.empty}
          </EmptyContent>
        </EmptyCell>
      </TableRow>
    </Empty>
  )
}

TableEmpty.displayName = 'TableEmpty'
