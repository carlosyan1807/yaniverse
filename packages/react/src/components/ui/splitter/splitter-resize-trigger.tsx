'use client'

import type { ResizeTriggerProps } from './primitives.ts'
import { ResizeTrigger, ResizeTriggerIndicator } from './primitives.ts'
import { SplitterResizeTriggerSeparator } from './splitter-resize-trigger-separator.tsx'

export interface SplitterResizeTriggerProps extends ResizeTriggerProps {}

/** @element button */
export function SplitterResizeTrigger({ children, ...rest }: SplitterResizeTriggerProps) {
  return (
    <ResizeTrigger {...rest}>
      {children ?? (
        <>
          {/* 与显式路径同为带 partAttrs 的包装件——两条渲染路径 DOM 属性一致 */}
          <SplitterResizeTriggerSeparator />
          <ResizeTriggerIndicator />
        </>
      )}
    </ResizeTrigger>
  )
}

SplitterResizeTrigger.displayName = 'SplitterResizeTrigger'
