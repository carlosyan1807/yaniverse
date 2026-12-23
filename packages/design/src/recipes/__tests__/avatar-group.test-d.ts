/**
 * Avatar / AvatarGroup 外观轴同构 type-test（tsc --noEmit 裁决，vitest 不收集）。
 *
 * 两份 recipe 完全自包含，不再共享运行时基座；四个外观轴的键与值域靠这里钉死。
 */

import type { AvatarVariantProps } from '../avatar.ts'
import type { AvatarGroupVariantProps } from '../avatar-group.ts'

type Equals<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false

type Assert<T extends true> = T

type AppearanceKeys = 'variant' | 'intent' | 'size' | 'rounded'

type _AppearanceAxesMatch = Assert<Equals<Pick<AvatarGroupVariantProps, AppearanceKeys>, AvatarVariantProps>>
