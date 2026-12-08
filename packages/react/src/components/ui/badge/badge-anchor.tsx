'use client'

import type { AnchorProps } from './primitives.ts'
import { Anchor, partAttrs } from './primitives.ts'

export interface BadgeAnchorProps extends AnchorProps {}

/**
 * 为徽标提供定位参照。
 *
 * @element div
 */
export function BadgeAnchor({ placement = 'top-end', ...rest }: BadgeAnchorProps) {
  return <Anchor {...partAttrs.anchor} placement={placement} {...rest} />
}

BadgeAnchor.displayName = 'BadgeAnchor'
