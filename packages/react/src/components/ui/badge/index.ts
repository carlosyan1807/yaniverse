import { BadgeContent } from './badge-content.tsx'
import { BadgeRoot } from './badge-root.tsx'

type BadgeComponent = typeof BadgeContent & {
  Root: typeof BadgeRoot
  Content: typeof BadgeContent
  displayName?: string | undefined
}

export const Badge: BadgeComponent = Object.assign(
  BadgeContent,
  { Root: BadgeRoot, Content: BadgeContent },
  { displayName: 'Badge' },
)

export { type BadgeContentProps, type BadgeContentProps as BadgeProps } from './badge-content.tsx'
export { type BadgeRootProps } from './badge-root.tsx'

export { BadgeContent, BadgeRoot }
