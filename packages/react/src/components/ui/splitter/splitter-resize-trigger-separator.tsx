'use client'

import type { ResizeTriggerSeparatorProps } from './primitives.ts'
import { partAttrs, ResizeTriggerSeparator } from './primitives.ts'

export interface SplitterResizeTriggerSeparatorProps extends ResizeTriggerSeparatorProps {}

/** @element div */
export function SplitterResizeTriggerSeparator(props: SplitterResizeTriggerSeparatorProps) {
  return <ResizeTriggerSeparator {...partAttrs.resizeTriggerSeparator} {...props} />
}

SplitterResizeTriggerSeparator.displayName = 'SplitterResizeTriggerSeparator'
