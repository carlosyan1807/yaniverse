'use client'

import { menuRecipe } from '@yaniverse/design/recipes'

import { splitProps } from '#/utils/index.ts'

import { MenuVariantContext, useMenuVariantContext } from './context.ts'
import type { RootProps } from './primitives.ts'
import { Root } from './primitives.ts'

export interface MenuRootProps extends RootProps {}

/**
 * 提供菜单状态与变体上下文
 *
 * 嵌套子菜单的 variants 会在这里合并后向下透传。
 *
 * @element none
 */
export function MenuRoot({ children, ...rest }: MenuRootProps) {
  const [ownVariants, restProps] = splitProps(rest, menuRecipe.variantKeys)
  const parentVariants = useMenuVariantContext()
  const mergedVariants = { ...parentVariants, ...ownVariants }
  return (
    <MenuVariantContext.Provider value={mergedVariants}>
      <Root {...mergedVariants} {...restProps}>
        {children}
      </Root>
    </MenuVariantContext.Provider>
  )
}

MenuRoot.displayName = 'MenuRoot'
