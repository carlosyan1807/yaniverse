import { useCallback, useRef } from 'react'

import type { ViewportChannel, ViewportSignals, ViewportState } from '@yaniverse/toolkit/browser'

import { useIsomorphicLayoutEffect } from '../use-isomorphic-layout-effect.ts'
import { useResolvedChannels, viewportEmitter } from './shared.ts'

export type UseViewportRefOptions = {
  /**
   * 订阅的通道集合。省略或空数组时订阅全部 4 通道。
   * @defaultValue `['scroll', 'resize', 'orientation', 'visibility']`
   */
  channels?: ViewportChannel | ViewportChannel[]
  /**
   * 是否在 ref 值中携带信号字段（`orientationCount` / `resizeCount` / `scrollCount` / `visibilityChangeCount`）。
   * @defaultValue `false`
   */
  includeSignals?: boolean
}

/**
 * 订阅 viewport 状态变化的 React 钩子（不重渲染型）。
 *
 * 返回一个稳定的 `getSnapshot` 函数，调用方在自己的事件 / effect 中
 * 主动读取最新 viewport 状态，**不触发 React 重渲染**。
 *
 * 与 {@link useViewportState} 的差异：
 * - {@link useViewportState}：viewport 变化时自动重渲染组件
 * - `useViewportRef`：viewport 变化仅更新内部 ref，组件不重渲染；
 *   消费者在合适的时机调用 `getSnapshot()` 读取最新值
 *
 * 适用场景：涟漪 portal 定位、scroll-bound 副作用、scheduler 触发等
 * 需要"读取最新 viewport 但不重渲染"的场景。
 *
 * - **SSR 安全**：服务端渲染阶段返回 `() => null`，hydration 后首次
 *   `useIsomorphicLayoutEffect` 触发订阅并填充 ref。
 * - **getter 引用稳定**：通过 `useCallback([])` 锁定，多次渲染返回同一函数。
 * - **同步早一帧订阅**：使用 `useIsomorphicLayoutEffect` 在 mount 后
 *   DOM mutation 同步阶段订阅，避免 hydration 后首帧漏通知。
 * - **不暴露 `throttle`**：ref 写入是廉价的（不触发重渲染），
 *   节流对 R2 钩子无意义；应用层若要降低读取频率，自行控制调用时机即可。
 *
 * @param opts - 订阅选项
 * @returns 稳定的 getSnapshot 函数，返回当前 viewport 状态或 `null`（SSR / 未初始化）。
 *   `includeSignals: true` 时返回函数类型收窄为返回 {@link ViewportSignals}。
 *
 * @example
 * ```tsx
 * function RippleContainer() {
 *   const getViewport = useViewportRef({ channels: 'scroll' })
 *
 *   useEffect(() => {
 *     const vp = getViewport()
 *     if (!vp) return
 *     // 用 vp.scrollY / vp.scrollX 做副作用，不触发重渲染
 *   }, [someDep])
 *
 *   return null
 * }
 * ```
 */
export function useViewportRef(opts: UseViewportRefOptions & { includeSignals: true }): () => ViewportSignals | null
export function useViewportRef(opts?: UseViewportRefOptions): () => ViewportState | null
export function useViewportRef(opts: UseViewportRefOptions = {}): () => ViewportState | ViewportSignals | null {
  const { channels: channelsOpt, includeSignals = false } = opts

  // channels 引用通过 useResolvedChannels 稳定化
  const channels = useResolvedChannels(channelsOpt)

  const stateRef = useRef<ViewportState | ViewportSignals | null>(null)

  // getter 引用永远不变（useCallback([]) 锁定）
  const getSnapshot = useCallback(() => stateRef.current, [])

  // 同步订阅：useIsomorphicLayoutEffect 在 mount 后 DOM mutation 同步阶段触发
  useIsomorphicLayoutEffect(() => {
    // mount 时立即拿一次值填充 ref（不依赖 emitter 的 immediate 选项，
    // 因为 useLayoutEffect 时机比 emitter broadcast 早，确保首屏即有值）
    stateRef.current = includeSignals ? viewportEmitter.getSignals() : viewportEmitter.getSnapshot()

    const stop = viewportEmitter.subscribe(
      channels,
      (state) => {
        stateRef.current = state
      },
      { includeSignals },
    )
    return stop
  }, [channels, includeSignals])

  return getSnapshot
}
