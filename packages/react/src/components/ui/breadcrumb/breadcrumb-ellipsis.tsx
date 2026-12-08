'use client'

import { IconDots } from '#/components/icons/index.ts'
import { useRootTranslations } from '#/components/shared/index.ts'

import type { EllipsisProps } from './primitives.ts'
import { Ellipsis, partAttrs } from './primitives.ts'
import { breadcrumbTranslations } from './translations.ts'

export interface BreadcrumbEllipsisProps extends EllipsisProps {}

/**
 * 表示被折叠的中间层级，默认为省略号图标。
 *
 * `aria-label` 默认为“更多导航”，可经 `translations` 覆盖；`children` 可替换默认内容。
 * 菜单场景中可包在 `Menu.Trigger asChild` 内使用。
 *
 * @element button
 */
export function BreadcrumbEllipsis({ children, 'aria-label': ariaLabel, ...rest }: BreadcrumbEllipsisProps) {
  const { ellipsisLabel } = useRootTranslations('breadcrumb', breadcrumbTranslations)

  return (
    <Ellipsis {...partAttrs.ellipsis} type="button" aria-label={ariaLabel ?? ellipsisLabel} {...rest}>
      {children ?? <IconDots />}
    </Ellipsis>
  )
}

BreadcrumbEllipsis.displayName = 'BreadcrumbEllipsis'
