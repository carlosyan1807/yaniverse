'use client'

import type { ReactElement } from 'react'

import type { ScrollbarProps } from './primitives.ts'
import { Scrollbar, Thumb } from './primitives.ts'

export interface ScrollAreaScrollbarProps extends Omit<ScrollbarProps, 'asChild'> {
  /** 自定义滑块（单节点）；缺省渲染内置滑块，传入时由内置 Thumb 承载拖拽与量测。 */
  children?: ReactElement
}

/**
 * 内置滑块。
 *
 * @element div
 */
export function ScrollAreaScrollbar({ children, ...rest }: ScrollAreaScrollbarProps) {
  // zag 要求 Thumb 是 Scrollbar 的后代且每方向唯一，故由本组件统一输出，不开放裸 Thumb。
  return <Scrollbar {...rest}>{children ? <Thumb asChild>{children}</Thumb> : <Thumb />}</Scrollbar>
}

ScrollAreaScrollbar.displayName = 'ScrollAreaScrollbar'
