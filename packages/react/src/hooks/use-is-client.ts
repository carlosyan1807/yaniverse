import { useSyncExternalStore } from 'react'

import { noop } from '@yaniverse/toolkit'

/**
 * 用于判断组件是否在客户端环境中运行的钩子。
 *
 * - 使用 `useSyncExternalStore`，无需额外的 `useState` 进行状态管理。
 *
 * @requires React 18+
 *
 * @returns 一个布尔值，如果组件在客户端环境中运行，则返回true；否则返回false。
 *
 * @example
 * const isClient = useIsClient();
 * console.log(isClient); // 客户端渲染时为 true，服务端渲染时为 false。
 */
export function useIsClient() {
  const isClient = useSyncExternalStore(
    () => noop,
    // 在客户端的水合之后
    () => true,
    // 在服务器端及水合过程中
    () => false,
  )

  return isClient
}
