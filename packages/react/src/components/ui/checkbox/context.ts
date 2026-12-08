'use client'

import type { CheckboxVariantProps } from '@yaniverse/design/recipes'

import { createContext } from '#/utils/index.ts'

/**
 * Group → Root 的 variant 继承通道（样式层）。
 *
 * 背景：createStyleContext 的 withProvider 每次用自家 props 重建样式上下文，
 * Group（注册表 providerSlots 容器槽，自建上下文）下发的 intent/size/rounded
 * 到 Root 边界即被影子掉。Ark 侧 Group 经 getItemProps 向 item 透传行为
 * （自身 props 优先），本 context 镜像该语义——只传 variants，不碰 Ark 状态。
 *
 * 独立使用时无 Group 可读是正常态，故用非严格模式（`strict: false` +
 * `defaultValue: {}`，空 variants 即走 recipe 默认）；而不用样式上下文的严格版
 * useStyleContext（无 Provider 即 throw）。生成器只写 primitives.ts
 */
export const [GroupVariantContext, useGroupVariantContext] = createContext<Partial<CheckboxVariantProps>>({
  name: 'GroupVariantContext',
  strict: false,
  defaultValue: {},
})
