'use client'

import { withoutAsChild } from '#/components/shared/index.ts'

import type { ItemContentPartsProps } from './contracts.ts'
import { ItemContentAfter } from './item-content-after.tsx'
import { ItemContentBefore } from './item-content-before.tsx'
import { ItemContentContent } from './item-content-content.tsx'
import { ItemContentDescription } from './item-content-description.tsx'
import { ItemContentLeading } from './item-content-leading.tsx'
import type { ItemContentRootProps } from './item-content-root.tsx'
import { ItemContentRoot } from './item-content-root.tsx'
import { ItemContentTitle } from './item-content-title.tsx'
import { ItemContentTrailing } from './item-content-trailing.tsx'
import { resolveItemContentLayout } from './use-item-content.ts'

export interface ItemContentProps extends Omit<ItemContentRootProps, 'asChild'>, ItemContentPartsProps {}

/**
 * 组合前置边道、前置饰件、内容、尾部饰件与后置边道，供 `Menu`、`Select`、`Combobox`
 * 等行宿主内部复用，也可由应用层自拼装列表行。`children` 作为标题，`description`
 * 作为补充说明。自拼装时使用 `ItemContent.Root`、`ItemContent.Content`、
 * `ItemContent.Title` 等命名空间部件。
 *
 * `size` 轴控制根字号，`only` 轴控制只保留一条边道；完整的轴说明由 recipe 文档提供。
 *
 * @element div
 */
export function ItemContent(props: ItemContentProps) {
  const { before, after, leading, trailing, description, children, ...rest } = withoutAsChild(props)
  // 布局判据与钩子形态共用一份（`resolveItemContentLayout`），两种形态不会在「哪些道该出现」上漂移
  const { parts, has } = resolveItemContentLayout({ before, after, leading, trailing, description, children })
  return (
    <ItemContentRoot {...rest}>
      {has.before && <ItemContentBefore>{parts.before}</ItemContentBefore>}
      {has.leading && <ItemContentLeading>{parts.leading}</ItemContentLeading>}
      <ItemContentContent>
        <ItemContentTitle>{parts.title}</ItemContentTitle>
        {has.description && <ItemContentDescription>{parts.description}</ItemContentDescription>}
      </ItemContentContent>
      {has.trailing && <ItemContentTrailing>{parts.trailing}</ItemContentTrailing>}
      {has.after && <ItemContentAfter>{parts.after}</ItemContentAfter>}
    </ItemContentRoot>
  )
}

ItemContent.displayName = 'ItemContent'
