'use client'

import type { AvatarVariantProps } from '@yaniverse/design/recipes'

import { createContext } from '#/utils/index.ts'

/**
 * AvatarGroup → Avatar 的内部通道：完整 Avatar 外观轴的组级缺省值与剩余计数。
 *
 * 非严格模式：Avatar 可以在组外独立使用，缺省即回退自身 recipe 的默认值。
 */
export type AvatarGroupContextValue = AvatarVariantProps & {
  remaining: number
}

export const [AvatarGroupContext, useAvatarGroupContext] = createContext<AvatarGroupContextValue>({
  name: 'AvatarGroupContext',
  strict: false,
  defaultValue: { remaining: 0 },
})
