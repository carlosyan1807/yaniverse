import { useCallback, useEffect, useState } from 'react'

export interface UseFullscreenOptions {
  /** 初始全屏态（默认 false，会话态，不持久化） */
  defaultOpen?: boolean
}

export interface UseFullscreenReturn {
  /** 全屏显示中 */
  fullscreen: boolean
  /** 设置全屏态 */
  setFullscreen: (fullscreen: boolean) => void
  /** 切换全屏态 */
  toggleFullscreen: () => void
}

/**
 * Overlay 全屏会话态（`<table.Root>` 的全屏与图片预览等 overlay 场景共用）。
 *
 * 注意：刻意不使用浏览器 Fullscreen API——CSS fixed 覆盖层级（`--z-index-fullscreen`）
 * 低于浮层（dialog/drawer 可正常置顶），而 Fullscreen API 会打乱该层级契约。
 * 真需要元素级全屏 API 时另起 `useBrowserFullscreen`，勿给本钩子加模式参数。
 *
 * 副作用：打开时锁定 body 滚动（与 dialog 的 lockScroll 语义一致）、Esc 退出
 * （`defaultPrevented` 守卫：dialog 先消费 Escape 时不抢）。
 *
 * @param options - 见 {@link UseFullscreenOptions}
 * @returns 全屏态与读写器（effect only，SSR 安全）
 */
export function useFullscreen(options?: UseFullscreenOptions): UseFullscreenReturn {
  const [fullscreen, setFullscreen] = useState(options?.defaultOpen ?? false)

  useEffect(() => {
    if (!fullscreen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.defaultPrevented) {
        setFullscreen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [fullscreen])

  useEffect(() => {
    if (!fullscreen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [fullscreen])

  const toggleFullscreen = useCallback(() => {
    setFullscreen((prev) => !prev)
  }, [])

  return { fullscreen, setFullscreen, toggleFullscreen }
}
