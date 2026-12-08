'use client'

import type { AvatarVariantProps } from '@yaniverse/design/recipes'

import { createContext } from '#/utils/index.ts'

/**
 * Group → Root 的 variant 继承通道（样式层）。
 *
 * 背景：createStyleContext 的 withProvider 每次用自家 props 重建样式上下文，
 * Group 下发的 variants 到 Root 边界即被影子掉。本 context 镜像该语义——只传 variants，不碰 Ark 状态。
 *
 * 独立使用时无 Group 可读是正常态，故用非严格模式（`strict: false` +
 * `defaultValue: {}`，空 variants 即走 recipe 默认）；而不用样式上下文的严格版
 * useStyleContext（无 Provider 即 throw）。生成器只写 primitives.ts。
 *
 * 消费面：AvatarRoot（头像）与 GroupCount（槽绑定即 root，经同一链读）——组内全体同步。
 */
export const [GroupVariantContext, useGroupVariantContext] = createContext<Partial<AvatarVariantProps>>({
  name: 'GroupVariantContext',
  strict: false,
  defaultValue: {},
})
