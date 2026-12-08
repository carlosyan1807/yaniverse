'use client'

import type { PaginationVariantProps } from '@yaniverse/design/recipes'
import { paginationRecipe } from '@yaniverse/design/recipes'

import { splitProps } from '#/utils/index.ts'

import type { ButtonProps } from '../button/index.ts'
import { Button } from '../button/index.ts'
import { usePaginationButtonVariants } from './context.ts'
import type { ItemProps } from './primitives.ts'
import { Item } from './primitives.ts'

export interface PaginationItemProps extends ItemProps, Partial<PaginationVariantProps>, Pick<ButtonProps, 'ripple'> {}

/**
 * （分页根 `type="link"` 时为 `<a>`）。
 * 当前页由 `data-selected` 标记；显式 `asChild` 时不套用按钮外观。
 *
 * @element button
 */
export function PaginationItem({ children, ...rest }: PaginationItemProps) {
  const [{ ripple, asChild }, ownVariants, machineProps] = splitProps(
    rest,
    ['ripple', 'asChild'],
    paginationRecipe.variantKeys,
  )
  const ctxVariants = usePaginationButtonVariants()
  // 显式 asChild 直达宿主（Button 退出，调用方自理）；缺省走 Button（宿主恒 asChild 合并）。
  if (asChild !== undefined) {
    return (
      <Item asChild={asChild} {...machineProps}>
        {children}
      </Item>
    )
  }
  return (
    <Item asChild {...machineProps}>
      <Button {...ctxVariants} {...ownVariants} ripple={ripple}>
        {children}
      </Button>
    </Item>
  )
}

PaginationItem.displayName = 'PaginationItem'
