'use client'

import { avatarRecipe } from '@yaniverse/design/recipes'

import { splitProps } from '#/utils/index.ts'

import { GroupVariantContext, useGroupVariantContext } from './context.ts'
import type { GroupProps } from './primitives.ts'
import { Group, partAttrs } from './primitives.ts'
export interface AvatarGroupProps extends GroupProps {}

/**
 * 横向叠排子头像，并统一设置尺寸等变体；子头像显式 props 可覆盖。
 *
 * 叠排顺序与 DOM 顺序一致（后压前；RTL 自动镜像）。
 *
 * @element div
 */
export function AvatarGroup({ children, ...rest }: AvatarGroupProps) {
  const [ownVariants, restProps] = splitProps(rest, avatarRecipe.variantKeys)
  const outerVariants = useGroupVariantContext()
  const mergedVariants = { ...outerVariants, ...ownVariants }
  return (
    <GroupVariantContext.Provider value={mergedVariants}>
      <Group {...partAttrs.group} {...mergedVariants} {...restProps}>
        {children}
      </Group>
    </GroupVariantContext.Provider>
  )
}

AvatarGroup.displayName = 'AvatarGroup'
