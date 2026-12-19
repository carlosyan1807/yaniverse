import type { ReactNode } from 'react'

import type { ItemContentParts } from '@yaniverse/design/recipes'
import type { Assign } from '@yaniverse/toolkit'

import type { WithPartChannels } from '#/components/shared/index.ts'

export const itemContentPublicPropKeys = [
  'asChild',
  'leading',
  'trailing',
  'description',
  'classNames',
  'styles',
] as const satisfies ReadonlyArray<keyof ItemContentPartsProps | 'asChild'>

export type WithItemContent<T extends { asChild?: unknown }> = Assign<
  T,
  ItemContentPublicPartsProps & ItemContentCompositionProps
>

export type ItemContentPublicPartsProps = Omit<ItemContentPartsProps, 'before' | 'after'>

export interface ItemContentPartsProps extends WithPartChannels<ItemContentParts> {
  /** 标题内容，渲染在 `ItemContent.Title` 槽。 */
  children?: ReactNode
  /** 前置边道内容，承载前置指示器；行宿主内部使用时由宿主占用。 */
  before?: ReactNode
  /** 前置饰件内容，常用于图标、`Kbd` 或徽标。 */
  leading?: ReactNode
  /** 尾部饰件内容，常用于状态、快捷键或次级操作。 */
  trailing?: ReactNode
  /** 描述文本，渲染在标题下方。 */
  description?: ReactNode
  /** 后置边道内容，承载尾部指示器；行宿主内部使用时由宿主占用。 */
  after?: ReactNode
}

interface ItemContentCompositionProps {
  /**
   * 是否把布局交给子元素；设为 `true` 时直接渲染 `children`，由调用方负责内容布局。
   *
   * @defaultValue `false`
   */
  asChild?: boolean
}
