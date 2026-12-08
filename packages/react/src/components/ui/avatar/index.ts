import { Avatar as AvatarTarget } from './avatar.tsx'
import { AvatarFallback } from './avatar-fallback.tsx'
import { AvatarGroup } from './avatar-group.tsx'
import { AvatarGroupCount } from './avatar-group-count.tsx'
import { AvatarImage } from './avatar-image.tsx'
import { AvatarRoot } from './avatar-root.tsx'
import { AvatarContext, RootProvider } from './primitives.ts'

export {
  AvatarContext,
  type AvatarContextProps,
  type AvatarStatusChangeDetails,
  type UseAvatarContext,
  type UseAvatarProps,
  type UseAvatarReturn,
  useAvatar,
  useAvatarContext,
} from './primitives.ts'

export const Avatar = Object.assign(
  AvatarTarget,
  {
    Root: AvatarRoot,
    RootProvider,
    Fallback: AvatarFallback,
    Image: AvatarImage,
    Group: AvatarGroup,
    GroupCount: AvatarGroupCount,
    Context: AvatarContext,
  },
  { displayName: 'Avatar' },
)

export { type AvatarProps } from './avatar.tsx'
export { AvatarFallback, type AvatarFallbackProps } from './avatar-fallback.tsx'
export { AvatarGroup, type AvatarGroupProps } from './avatar-group.tsx'
export { AvatarGroupCount, type AvatarGroupCountProps } from './avatar-group-count.tsx'
export { AvatarImage, type AvatarImageProps } from './avatar-image.tsx'
export { AvatarRoot, type AvatarRootProps } from './avatar-root.tsx'
export {
  RootProvider as AvatarRootProvider,
  type RootProviderProps as AvatarRootProviderProps,
} from './primitives.ts'
