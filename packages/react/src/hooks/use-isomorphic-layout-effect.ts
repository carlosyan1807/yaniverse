import { useEffect, useLayoutEffect } from 'react'

/**
 * SSR-safe useLayoutEffect。
 *
 * 在浏览器环境等价于 {@link useLayoutEffect}：在 DOM mutation 后同步触发，
 * 阻塞浏览器绘制；适合 viewport 订阅这种「mount 同步早一帧挂 listener」
 * 以避免 hydration 后首帧漏通知的场景。
 *
 * 在 SSR / 非浏览器环境降级为 {@link useEffect}，避免 React 抛出
 * `useLayoutEffect does nothing on the server` 警告。
 *
 * 仅 viewport 钩子内部消费，不对外导出。
 *
 * @see {@link https://react.dev/reference/react/useLayoutEffect}
 */
export const useIsomorphicLayoutEffect = typeof globalThis.window !== 'undefined' ? useLayoutEffect : useEffect
