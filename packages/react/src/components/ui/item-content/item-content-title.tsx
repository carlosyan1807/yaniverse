'use client'

import type { TitleProps } from './primitives.ts'
import { partAttrs, Title } from './primitives.ts'

export interface ItemContentTitleProps extends TitleProps {}

/**
 * 使用 `children` 作为标题文本。
 *
 * @element div
 */
export function ItemContentTitle(props: ItemContentTitleProps) {
  return <Title {...partAttrs.title} {...props} />
}

ItemContentTitle.displayName = 'ItemContentTitle'
