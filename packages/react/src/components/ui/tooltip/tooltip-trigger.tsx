'use client'

import { cloneElement, isValidElement } from 'react'

import { cn } from '@yaniverse/design/styling'

import type { TriggerProps } from './primitives.ts'
import { partAttrs, Trigger, TriggerWrapper } from './primitives.ts'

export interface TooltipTriggerProps extends TriggerProps {
  /**
   * 禁用触发器仍显示提示。启用后会在触发器外包一层 `span` 承接指针事件，
   * 要求子内容是单个 React 元素。
   *
   * Root 的 `disabled` 是提示总闸，与本属性正交；总闸关闭时仍不会显示。
   */
  showWhenDisabled?: boolean
}

/**
 * 启用 `showWhenDisabled` 时外包 `span` 承接指针事件。
 *
 * @element button
 */
export function TooltipTrigger({ showWhenDisabled = false, children, ...rest }: TooltipTriggerProps) {
  if (!showWhenDisabled || !isValidElement<{ className?: string }>(children)) {
    return <Trigger {...rest}>{children}</Trigger>
  }
  return (
    <Trigger {...rest} asChild>
      <TriggerWrapper {...partAttrs.triggerWrapper}>
        {cloneElement(children, { className: cn(children.props.className, 'pointer-events-none') })}
      </TriggerWrapper>
    </Trigger>
  )
}

TooltipTrigger.displayName = 'TooltipTrigger'
