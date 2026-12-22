'use client'

import { ark } from '@ark-ui/react/factory'
import type { ComponentProps } from 'react'

import { avatarGroupRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

/** AvatarGroup primitives：recipe part 的薄绑定（root / count）。无行为语义。 */
const { withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(avatarGroupRecipe, {
  name: 'AvatarGroup',
})

export const Root = withProvider(ark.div, 'root')

export const Count = withContext(ark.div, 'count')

export const partAttrs = createPartAttrs(avatarGroupRecipe, 'avatar-group')

export { usePartProps, useStyleContext }

export interface RootProps extends ComponentProps<typeof Root> {}

export interface CountProps extends ComponentProps<typeof Count> {}
