'use client'

import type { MenuVariantProps } from '@yaniverse/design/recipes'

import { createContext } from '#/utils/index.ts'

/**
 * 外层菜单 → 嵌套子菜单的 variant 继承通道（样式层，单 context 打包全 variant）。
 *
 * 背景：Ark 只链接机器父子（open 联动/键盘导航/trigger 回调），样式 variant
 * 零透传；且子菜单的 `TriggerItem` 在 React 树上属内层 Root，视觉却长在外层
 * Content 里——无继承时吃 recipe 缺省（`size="sm"` 外层里的裸 `<Menu>`
 * 触发项落 `md`，混排故事实证）。本 context 镜像 avatar `GroupVariantContext`
 * 语义——只传 variants，不碰 Ark 状态。
 *
 * 合并序由消费方 `menu-root.tsx` 执行：显式 > 父 > 缺省；合并结果继续下发，
 * 多层嵌套逐层透传。独立使用时无父可读是正常态，故非严格模式。
 */
export const [MenuVariantContext, useMenuVariantContext] = createContext<Partial<MenuVariantProps>>({
  name: 'MenuVariantContext',
  strict: false,
  defaultValue: {},
})
