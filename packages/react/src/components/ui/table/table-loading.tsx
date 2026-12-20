'use client'

import type { ReactNode } from 'react'

import { Spinner } from '#/components/icons/index.ts'
import { useRootTranslations } from '#/components/shared/index.ts'

import type { LoadingProps } from './primitives.ts'
import { Loading, partAttrs } from './primitives.ts'
import { tableTranslations } from './translations.ts'

export interface TableLoadingProps extends LoadingProps {
  /**
   * 自定义加载指示器。
   * @defaultValue `<Spinner />`
   */
  indicator?: ReactNode | undefined
  /**
   * 是否展示遮罩（异步态只有消费方知道；`false` 渲染 null）。
   * @defaultValue `true`
   */
  show?: boolean | undefined
  /** 覆盖文案（缺省取文案表 `loading`：显式 children > ConfigProvider > 内建中文） */
  children?: LoadingProps['children']
}

/**
 * 绝对定位铺满最近的定位容器；是否展示由 `show` 控制。
 * 默认文案优先级：显式 children > ConfigProvider > 内建中文。
 *
 * @element div
 *
 * @example
 * ```tsx
 * <Table.Root>
 *   <Table.Content>…</Table.Content>
 *   <Table.Loading show={isLoading} />
 * </Table.Root>
 * ```
 */
export function TableLoading({ show = true, indicator, children, ...props }: TableLoadingProps) {
  const translations = useRootTranslations('table', tableTranslations)

  if (!show) {
    return null
  }

  return (
    <Loading {...partAttrs.loading} role="status" {...props}>
      {indicator === undefined ? <Spinner /> : indicator}
      {children ?? translations.loading}
    </Loading>
  )
}

TableLoading.displayName = 'TableLoading'
