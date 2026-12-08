'use client'

import type { PaginationVariantProps } from '@yaniverse/design/recipes'
import { paginationRecipe } from '@yaniverse/design/recipes'

import { splitProps } from '#/utils/index.ts'

import type { ButtonProps } from '../button/index.ts'
import { Button } from '../button/index.ts'
import { usePaginationButtonVariants } from './context.ts'
import type { LastTriggerProps } from './primitives.ts'
import { LastTrigger } from './primitives.ts'

export interface PaginationLastTriggerProps
  extends LastTriggerProps,
    Partial<PaginationVariantProps>,
    Pick<ButtonProps, 'ripple'> {}

/**
 * （分页根 `type="link"` 时为 `<a>`）。
 * 末页时自动禁用；显式 `asChild` 时不套用按钮外观。
 *
 * @element button
 */
export function PaginationLastTrigger({ children, ...rest }: PaginationLastTriggerProps) {
  const [{ ripple, asChild }, ownVariants, machineProps] = splitProps(
    rest,
    ['ripple', 'asChild'],
    paginationRecipe.variantKeys,
  )
  const ctxVariants = usePaginationButtonVariants()
  // 显式 asChild 直达宿主（Button 退出，调用方自理）；缺省走 Button（宿主恒 asChild 合并）。
  if (asChild !== undefined) {
    return (
      <LastTrigger asChild={asChild} {...machineProps}>
        {children}
      </LastTrigger>
    )
  }
  return (
    <LastTrigger asChild {...machineProps}>
      <Button {...ctxVariants} {...ownVariants} ripple={ripple}>
        {children}
      </Button>
    </LastTrigger>
  )
}

PaginationLastTrigger.displayName = 'PaginationLastTrigger'
