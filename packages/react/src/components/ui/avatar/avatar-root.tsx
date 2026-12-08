'use client'

import { avatarRecipe } from '@yaniverse/design/recipes'

import { splitProps } from '#/utils/index.ts'

import { useGroupVariantContext } from './context.ts'
import type { RootProps } from './primitives.ts'
import { Root } from './primitives.ts'
export interface AvatarRootProps extends RootProps {}

/**
 * 放在 `Avatar.Group` 中时继承组的尺寸等变体；显式传入的 props 覆盖组默认值。
 *
 * @element div
 */
export function AvatarRoot({ children, ...rest }: AvatarRootProps) {
  const [ownVariants, restProps] = splitProps(rest, avatarRecipe.variantKeys)
  const groupVariants = useGroupVariantContext()
  return (
    <Root {...groupVariants} {...ownVariants} {...restProps}>
      {children}
    </Root>
  )
}

AvatarRoot.displayName = 'AvatarRoot'
