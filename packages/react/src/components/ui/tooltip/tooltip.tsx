'use client'

import type { ReactNode } from 'react'

import { withoutAsChild } from '#/components/shared/index.ts'

import type { TooltipContentProps } from './tooltip-content.tsx'
import { TooltipContent } from './tooltip-content.tsx'
import type { TooltipRootProps } from './tooltip-root.tsx'
import { TooltipRoot } from './tooltip-root.tsx'
import type { TooltipTriggerProps } from './tooltip-trigger.tsx'
import { TooltipTrigger } from './tooltip-trigger.tsx'

export interface TooltipProps
  extends Omit<TooltipRootProps, 'asChild'>,
    Pick<TooltipContentProps, 'portal' | 'showArrow'>,
    Pick<TooltipTriggerProps, 'showWhenDisabled' | 'tabIndex'> {
  content?: ReactNode
}

/**
 * 组合根、触发器与内容；`disabled` 时直接渲染 children。
 *
 * @element div
 */
export function Tooltip(props: TooltipProps) {
  const {
    children,
    portal,
    showArrow,
    showWhenDisabled = false,
    tabIndex,
    content,
    disabled,
    ...rest
  } = withoutAsChild(props)
  if (disabled) return children

  return (
    <TooltipRoot {...rest}>
      {/* tabIndex 转交 Trigger（Root 非 DOM 元素不消费）：wrapper 路径经 asChild 落 span，其余落 trigger 本体 */}
      <TooltipTrigger asChild showWhenDisabled={showWhenDisabled} {...(tabIndex === undefined ? null : { tabIndex })}>
        {children}
      </TooltipTrigger>
      <TooltipContent portal={portal} showArrow={showArrow}>
        {content}
      </TooltipContent>
    </TooltipRoot>
  )
}

Tooltip.displayName = 'Tooltip'
