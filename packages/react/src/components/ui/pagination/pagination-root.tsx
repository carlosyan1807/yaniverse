'use client'

import type { PaginationVariantProps } from '@yaniverse/design/recipes'
import { paginationRecipe } from '@yaniverse/design/recipes'

import { splitProps } from '#/utils/index.ts'

import type { PaginationButtonVariantValue } from './context.ts'
import { PaginationButtonVariantContext, usePaginationButtonVariants } from './context.ts'
import type { RootProps } from './primitives.ts'
import { Root } from './primitives.ts'

export interface PaginationRootProps extends RootProps, Partial<PaginationVariantProps> {}

/**
 * 为全部触发器下发按钮外观变体。
 *
 * @element nav
 */
export function PaginationRoot({ children, ...rest }: PaginationRootProps) {
  // 按钮轴在根处收口：不透传 Ark Root，显式值覆盖父级通道后经 context 下发。
  const [ownVariants, restProps] = splitProps(rest, paginationRecipe.variantKeys)
  const parentVariants = usePaginationButtonVariants()
  const mergedVariants: PaginationButtonVariantValue = { ...parentVariants, ...ownVariants }
  return (
    <PaginationButtonVariantContext.Provider value={mergedVariants}>
      <Root {...restProps}>{children}</Root>
    </PaginationButtonVariantContext.Provider>
  )
}

PaginationRoot.displayName = 'PaginationRoot'
