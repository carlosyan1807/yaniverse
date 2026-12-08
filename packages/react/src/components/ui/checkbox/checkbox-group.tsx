'use client'

import { checkboxRecipe } from '@yaniverse/design/recipes'

import { splitProps } from '#/utils/index.ts'

import { GroupVariantContext, useGroupVariantContext } from './context.ts'
import type { GroupProps } from './primitives.ts'
import { Group } from './primitives.ts'

export interface CheckboxGroupProps extends GroupProps {}

/**
 * 复选组：Ark Group 行为 + variant 下发。
 *
 * 自身显式传的 variants 渲染自身 group 槽，同时经 GroupVariantContext
 * 下发给子树 Root 作默认（Root 自身显式值优先）；嵌套 Group 时内层同样先合
 * 并外层再提供。index 的 Group 成员由 `<comp>-<part>.tsx` 文件约定自动接管。
 *
 * @element div
 */
export function CheckboxGroup({ children, ...rest }: CheckboxGroupProps) {
  const [ownVariants, restProps] = splitProps(rest, checkboxRecipe.variantKeys)
  const outerVariants = useGroupVariantContext()
  const mergedVariants = { ...outerVariants, ...ownVariants }
  return (
    <GroupVariantContext.Provider value={mergedVariants}>
      <Group {...mergedVariants} {...restProps}>
        {children}
      </Group>
    </GroupVariantContext.Provider>
  )
}

CheckboxGroup.displayName = 'CheckboxGroup'
