'use client'

import { checkboxRecipe } from '@yaniverse/design/recipes'

import { splitProps } from '#/utils/index.ts'

import { GroupVariantContext, useGroupVariantContext } from './context.ts'
import type { GroupProviderProps } from './primitives.ts'
import { GroupProvider } from './primitives.ts'

export interface CheckboxGroupProviderProps extends GroupProviderProps {}

/**
 * 外部状态驱动的复选组 Provider：由 `Checkbox.RootProvider` 传入 group state。
 *
 * 与 `Checkbox.Group` 同源：自身显式 variants 渲染 group 槽，并经 GroupVariantContext
 * 下发给子树 Root 作默认（Root 自身显式值优先）；嵌套时合并外层 variants。
 *
 * @element div
 */
export function CheckboxGroupProvider({ children, ...rest }: CheckboxGroupProviderProps) {
  const [ownVariants, restProps] = splitProps(rest, checkboxRecipe.variantKeys)
  const outerVariants = useGroupVariantContext()
  const mergedVariants = { ...outerVariants, ...ownVariants }
  return (
    <GroupVariantContext.Provider value={mergedVariants}>
      <GroupProvider {...mergedVariants} {...restProps}>
        {children}
      </GroupProvider>
    </GroupVariantContext.Provider>
  )
}

CheckboxGroupProvider.displayName = 'CheckboxGroupProvider'
