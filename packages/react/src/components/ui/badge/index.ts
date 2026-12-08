type BadgeComponent = typeof BadgeTarget & {
  Anchor: typeof BadgeAnchor
  displayName?: string | undefined
}

import { Badge as BadgeTarget } from './badge.tsx'
import { BadgeAnchor } from './badge-anchor.tsx'

/** Badge 公共面：徽标本体直出 + `Badge.Anchor` 语义锚键。 */
export const Badge: BadgeComponent = Object.assign(BadgeTarget, { Anchor: BadgeAnchor })

export { type BadgeProps } from './badge.tsx'
export { BadgeAnchor, type BadgeAnchorProps } from './badge-anchor.tsx'
