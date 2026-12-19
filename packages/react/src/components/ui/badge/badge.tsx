'use client'

import { withoutAsChild } from '#/components/shared/index.ts'

import type { ContentProps } from './primitives.ts'
import { Content, partAttrs, useStyleContext } from './primitives.ts'

export interface BadgeProps extends Omit<ContentProps, 'asChild'> {
  /**
   * 是否显示徽标。
   * @defaultValue `true`
   */
  visible?: boolean
}

/**
 * 作为 Anchor 子节点时悬于锚点四角；空 children 渲染为圆点。
 *
 * @element div
 */
export function Badge(props: BadgeProps) {
  const { children, visible = true, dot: dotProp, placement: placementProp, ...rest } = withoutAsChild(props)
  const inAnchor = useStyleContext() !== undefined
  const dot = dotProp ?? children == null

  return (
    <Content
      {...partAttrs.content}
      role="status"
      {...rest}
      dot={dot}
      placement={placementProp ?? (inAnchor ? undefined : 'inline')}
      data-visible={visible}>
      {!dot && children}
    </Content>
  )
}

Badge.displayName = 'Badge'
