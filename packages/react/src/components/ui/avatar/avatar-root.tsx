'use client'

import { avatarRecipe } from '@yaniverse/design/recipes'

import { splitProps } from '#/utils/index.ts'

import { useAvatarGroupContext } from '../avatar-group/context.ts'
import type { RootProps } from './primitives.ts'
import { Root } from './primitives.ts'
export interface AvatarRootProps extends RootProps {}

/**
 * 放在 `AvatarGroup` 中时继承组的 variant / intent / 尺寸 / 圆角默认值；
 * 显式传入的 props 覆盖组默认值。
 *
 * @element div
 */
export function AvatarRoot({ children, ...rest }: AvatarRootProps) {
  const [ownVariants, restProps] = splitProps(rest, avatarRecipe.variantKeys)
  const { variant, intent, size, rounded } = useAvatarGroupContext()
  const groupVariants = { variant, intent, size, rounded }

  return (
    <Root {...groupVariants} {...ownVariants} {...restProps}>
      {children}
    </Root>
  )
}

AvatarRoot.displayName = 'AvatarRoot'
