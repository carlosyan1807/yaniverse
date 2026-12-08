'use client'

import type { DescriptionProps } from './primitives.ts'
import { Description, partAttrs } from './primitives.ts'

export interface ItemContentDescriptionProps extends DescriptionProps {}

/**
 * 用于补充说明文本。
 *
 * @element p
 */
export function ItemContentDescription(props: ItemContentDescriptionProps) {
  return <Description {...partAttrs.description} {...props} />
}

ItemContentDescription.displayName = 'ItemContentDescription'
