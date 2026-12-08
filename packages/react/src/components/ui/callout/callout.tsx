'use client'

import type { ReactNode } from 'react'

import { withoutAsChild } from '#/components/shared/index.ts'

import { CalloutActions } from './callout-actions.tsx'
import { CalloutContent } from './callout-content.tsx'
import { CalloutDescription } from './callout-description.tsx'
import { CalloutIndicator } from './callout-indicator.tsx'
import { CalloutRoot } from './callout-root.tsx'
import { CalloutTitle } from './callout-title.tsx'
import type { RootProps } from './primitives.ts'

export interface CalloutProps extends Omit<RootProps, 'title' | 'asChild'> {
  /** 标题；不传时不渲染。 */
  title?: ReactNode
  /** 描述文本；不传时不渲染。 */
  description?: ReactNode
  /**
   * 标记位内容；`undefined` 按 `intent` 显示内置图形，`false` 不渲染，其余值替换内容。
   *
   * `null` 视同未传。
   */
  indicator?: ReactNode | false
  /** 操作区内容；不传时不渲染。 */
  actions?: ReactNode
}

/**
 * 组合标记位、标题、描述与操作区。
 *
 * 需要自定义结构时使用 `Callout.Root` 等部件。
 *
 * @element div
 */
export function Callout(props: CalloutProps) {
  const { children, title, description, indicator, actions, ...rest } = withoutAsChild(props)
  return (
    <CalloutRoot {...rest}>
      {/* 三态：undefined 出默认图形、false 关闭；与 actions 的二态（!= null）刻意不同 */}
      {indicator !== false && <CalloutIndicator>{indicator}</CalloutIndicator>}
      <CalloutContent>
        {title != null && <CalloutTitle>{title}</CalloutTitle>}
        {description != null && <CalloutDescription>{description}</CalloutDescription>}
      </CalloutContent>
      {actions != null && <CalloutActions>{actions}</CalloutActions>}
      {children}
    </CalloutRoot>
  )
}

Callout.displayName = 'Callout'
