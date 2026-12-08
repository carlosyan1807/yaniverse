'use client'

import type { ComponentProps } from 'react'

import { useRootTranslations, withTranslations } from '#/components/shared/index.ts'

import type { RootProps } from './primitives.ts'
import { partAttrs, Root } from './primitives.ts'
import { breadcrumbTranslations } from './translations.ts'

function BreadcrumbRootImpl({ 'aria-label': ariaLabel, ...rest }: RootProps) {
  // impl 处于 HOC 注入的 context 之内，读到的就是本 Root 合并后的文案（含显式 prop 层）；
  // translations 只经 context 下发（forward: false），不落到 DOM
  const { rootLabel } = useRootTranslations('breadcrumb', breadcrumbTranslations)

  return <Root {...partAttrs.root} aria-label={ariaLabel ?? rootLabel} {...rest} />
}

/**
 * `aria-label` 默认为“面包屑”，可经 `translations` 覆盖。
 *
 * @element nav
 */
export const BreadcrumbRoot = withTranslations(BreadcrumbRootImpl, 'breadcrumb', breadcrumbTranslations, {
  forward: false,
})

export interface BreadcrumbRootProps extends ComponentProps<typeof BreadcrumbRoot> {}
