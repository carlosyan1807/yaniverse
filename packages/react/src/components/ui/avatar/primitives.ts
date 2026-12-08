'use client'

import { Avatar } from '@ark-ui/react/avatar'
import { ark } from '@ark-ui/react/factory'
import type { ComponentProps } from 'react'

import { avatarRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

export {
  AvatarContext,
  type AvatarContextProps,
  type AvatarStatusChangeDetails,
  type UseAvatarContext,
  type UseAvatarProps,
  type UseAvatarReturn,
  useAvatar,
  useAvatarContext,
} from '@ark-ui/react/avatar'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(avatarRecipe)

export { usePartProps, useStyleContext }

/** @element div */
export const RootProvider = withRootProvider(Avatar.RootProvider, { styledPart: 'root' })
export const Root = withProvider(Avatar.Root, 'root')
export const Fallback = withContext(Avatar.Fallback, 'fallback')
export const Image = withContext(Avatar.Image, 'image')
export const Group = withProvider(ark.div, 'group')
export const GroupCount = Root

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface FallbackProps extends ComponentProps<typeof Fallback> {}
export interface ImageProps extends ComponentProps<typeof Image> {}
export interface GroupProps extends ComponentProps<typeof Group> {}
export type GroupCountProps = RootProps

export const partAttrs = createPartAttrs(avatarRecipe, 'avatar')
