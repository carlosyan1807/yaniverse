type AvatarGroupComponent = typeof AvatarGroupRoot & {
  Root: typeof AvatarGroupRoot
  Count: typeof AvatarGroupCount
  displayName?: string | undefined
}

import { AvatarGroupCount } from './avatar-group-count.tsx'
import { AvatarGroupRoot } from './avatar-group-root.tsx'

export const AvatarGroup: AvatarGroupComponent = Object.assign(
  AvatarGroupRoot,
  {
    Root: AvatarGroupRoot,
    Count: AvatarGroupCount,
  },
  { displayName: 'AvatarGroup' },
)

export { type AvatarGroupCountProps, type AvatarGroupCountState } from './avatar-group-count.tsx'
export { type AvatarGroupRootProps as AvatarGroupProps, type AvatarGroupRootProps } from './avatar-group-root.tsx'

export { AvatarGroupCount, AvatarGroupRoot }
