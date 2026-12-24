'use client'

import type { RootProps } from './primitives.ts'
import { partAttrs, Root } from './primitives.ts'

export interface BadgeRootProps extends RootProps {}

/**
 * 徽章的定位包裹层：把目标与 `<Badge>` 放进同一个定位容器，内部的徽章会继承这里设置的定位与外观。
 *
 * 自身不渲染徽章，也不会自动补圆点——圆点同样需要显式放入 `<Badge />` 或 `<Badge.Content />`。
 * 当目标会裁剪溢出内容（如 `Avatar`）时，请使用 `<Badge.Root>`；独立徽章不需要包裹层，直接放进非裁剪的定位宿主即可。
 *
 * @element div
 */
export function BadgeRoot(props: BadgeRootProps) {
  return <Root {...partAttrs.root} {...props} />
}

BadgeRoot.displayName = 'BadgeRoot'
