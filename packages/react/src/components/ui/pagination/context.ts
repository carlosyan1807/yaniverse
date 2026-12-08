'use client'

import type { PaginationVariantProps } from '@yaniverse/design/recipes'
import { paginationRecipe } from '@yaniverse/design/recipes'

import { createContext } from '#/utils/index.ts'

/**
 * 分页根 → 各触发器的按钮视觉下发通道（variant/size/rounded + pin）。
 *
 * 缺省单源于 recipe（`paginationRecipe.defaultVariants`，现行 bordered 密度，
 * 与 button 缺省不同）+ 本文件 pin：`intent: 'neutral'` 恒定（pagination 无 intent 轴，
 * 镜像除外——不 pin 则 guest Button 回落 button 缺省 primary；选中态走 data-selected
 * primary）；`uppercase: false` 缺省关（trigger 可按实例开）。
 * 触发器只管合并（显式 > 本通道），不写缺省；
 * 值域由 recipe 程序化镜像 button（加值即跟进），此处只消费。
 * 机器行为（翻页/禁用）仍归 zag，与本通道正交。嵌套分页不存在，单层下发。
 */
/**
 * 通道值类型：镜像值域（`variant/size/rounded/uppercase`，触发器可覆盖）+
 * pin 住的 `intent: 'neutral'`（pagination 无 intent 轴；选中态走 data-selected）。
 */
export type PaginationButtonVariantValue = Partial<PaginationVariantProps> & { intent: 'neutral' }

export const [PaginationButtonVariantContext, usePaginationButtonVariants] =
  createContext<PaginationButtonVariantValue>({
    name: 'PaginationButtonVariantContext',
    strict: false,
    defaultValue: { ...paginationRecipe.defaultVariants, intent: 'neutral' as const, uppercase: false },
  })
