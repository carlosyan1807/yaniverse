type BreadcrumbComponent = typeof BreadcrumbTarget & {
  Root: typeof BreadcrumbRoot
  List: typeof BreadcrumbList
  Item: typeof BreadcrumbItem
  Separator: typeof BreadcrumbSeparator
  Ellipsis: typeof BreadcrumbEllipsis
  displayName?: string | undefined
}

import { Breadcrumb as BreadcrumbTarget } from './breadcrumb.tsx'
import { BreadcrumbEllipsis } from './breadcrumb-ellipsis.tsx'
import { BreadcrumbItem } from './breadcrumb-item.tsx'
import { BreadcrumbList } from './breadcrumb-list.tsx'
import { BreadcrumbRoot } from './breadcrumb-root.tsx'
import { BreadcrumbSeparator } from './breadcrumb-separator.tsx'

/**
 * Breadcrumb 单套公共面：完全体（items / 壳装配）+ 部件 dot 键。
 *
 * `Ellipsis` 为省略按钮本体（过深折叠的 `...` 触发器）：无 chrome，
 * 尺寸吃满外层 `Item`，chrome 由 `Item` 经 appearance 落位复用；
 * 菜单组装由消费方在 `Item` 内与 `Menu` 组合（`Menu.Trigger asChild` 直接包本件），库不跨组件依赖。
 */
export const Breadcrumb: BreadcrumbComponent = Object.assign(BreadcrumbTarget, {
  Root: BreadcrumbRoot,
  List: BreadcrumbList,
  Item: BreadcrumbItem,
  Separator: BreadcrumbSeparator,
  Ellipsis: BreadcrumbEllipsis,
})

export { type BreadcrumbProps } from './breadcrumb.tsx'
export { type BreadcrumbEllipsisProps } from './breadcrumb-ellipsis.tsx'
export { type BreadcrumbItemProps } from './breadcrumb-item.tsx'
export { type BreadcrumbListProps } from './breadcrumb-list.tsx'
export { type BreadcrumbRootProps } from './breadcrumb-root.tsx'
export { type BreadcrumbSeparatorProps } from './breadcrumb-separator.tsx'
export { type BreadcrumbTranslations } from './translations.ts'

export { BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbList, BreadcrumbRoot, BreadcrumbSeparator }
