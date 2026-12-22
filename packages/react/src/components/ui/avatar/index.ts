import { Avatar as AvatarTarget } from './avatar.tsx'
import { AvatarFallback } from './avatar-fallback.tsx'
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
    Context: AvatarContext,
  },
  { displayName: 'Avatar' },
)

export { type AvatarProps } from './avatar.tsx'
export { AvatarFallback, type AvatarFallbackProps } from './avatar-fallback.tsx'
export { AvatarImage, type AvatarImageProps } from './avatar-image.tsx'
export { AvatarRoot, type AvatarRootProps } from './avatar-root.tsx'
export {
  RootProvider as AvatarRootProvider,
  type RootProviderProps as AvatarRootProviderProps,
} from './primitives.ts'
