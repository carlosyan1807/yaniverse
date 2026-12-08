'use client'

import type { ReactNode } from 'react'
import { Fragment } from 'react'

import { withoutAsChild } from '#/components/shared/index.ts'

import { BreadcrumbItem } from './breadcrumb-item.tsx'
import { BreadcrumbList } from './breadcrumb-list.tsx'
import type { BreadcrumbRootProps } from './breadcrumb-root.tsx'
import { BreadcrumbRoot } from './breadcrumb-root.tsx'
import { BreadcrumbSeparator } from './breadcrumb-separator.tsx'

export interface BreadcrumbProps extends Omit<BreadcrumbRootProps, 'children' | 'asChild'> {
  /**
   * 项内容数组；组件自动穿插分隔符并将末项标记为当前页。与 `children` 二选一，同时传入时以 `items` 为准。
   *
   * 链接由应用层在项内容中表达（路由 `Link`、原生 `a` 或纯文本）。
   */
  items?: ReactNode[]
  /** 结构内容，自动包裹在列表容器内。与 `items` 二选一。 */
  children?: ReactNode
}

/**
 * `items` 与 `children` 两种内容通道二选一：前者自动穿插分隔符并标记末项，后者直接描述结构。需要自由组合时使用 `Breadcrumb.Root` 等部件。
 *
 * @element nav
 */
export function Breadcrumb(props: BreadcrumbProps) {
  const { items, children, ...rest } = withoutAsChild(props)
  return (
    <BreadcrumbRoot {...rest}>
      <BreadcrumbList>
        {items
          ? items.map((item, index) => (
              // 面包屑项为静态顺序列表，index key 无状态漂移
              <Fragment key={index}>
                {index > 0 && <BreadcrumbSeparator />}
                <BreadcrumbItem current={index === items.length - 1}>{item}</BreadcrumbItem>
              </Fragment>
            ))
          : children}
      </BreadcrumbList>
    </BreadcrumbRoot>
  )
}

Breadcrumb.displayName = 'Breadcrumb'
