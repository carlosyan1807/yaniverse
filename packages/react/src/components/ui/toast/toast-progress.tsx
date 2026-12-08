'use client'

import { useToastDuration } from './context.ts'
import type { ProgressProps } from './primitives.ts'
import { Progress, partAttrs, useToastContext } from './primitives.ts'

export interface ToastProgressProps extends ProgressProps {}

/**
 * 需在 `Toast.Root` 内渲染；时长取自 Toaster 注入的 duration，并随当前 toast 暂停。
 *
 * @element div
 */
export function ToastProgress(props: ToastProgressProps) {
  const { paused } = useToastContext()
  const duration = useToastDuration()

  // 进度由 CSS animation 驱动：时长与播放状态以 inline style 注入，recipe 只提供关键帧与默认时长。
  return (
    <Progress
      {...partAttrs.progress}
      {...props}
      style={{
        ...(Number.isFinite(duration) ? { animationDuration: `${duration}ms` } : {}),
        animationPlayState: paused ? 'paused' : 'running',
        ...props.style,
      }}
    />
  )
}

ToastProgress.displayName = 'ToastProgress'
