import { useSyncExternalStore } from 'react'

import { noop } from '@yaniverse/toolkit'

/**
 * 创建浏览器端"一次性快照 Hook"的工厂函数。
 *
 * 适用于值在客户端不会随时间变化的浏览器特性探测（如操作系统判定、触摸能力等）。
 * 工厂返回的 Hook 在客户端挂载时调用 `getSnapshot` 读取一次探测结果，
 * 由于不订阅任何外部 store，后续环境变化不会触发重新渲染。
 *
 * 服务端渲染（SSR）时调用 `getServerSnapshot` 返回默认值，避免 hydration mismatch。
 *
 * @typeParam T - 快照值类型
 * @param getSnapshot - 客户端快照函数，在浏览器环境中调用，返回当前探测结果
 * @param getServerSnapshot - 服务端快照函数，在 SSR 或非浏览器环境中调用，应返回稳定默认值
 * @param subscribe - 可选订阅器，默认为不订阅（`noop`）。仅当需要响应运行时变化时才需传入真实订阅器
 * @returns 一个无参 Hook，调用即返回当前探测结果
 *
 * @example
 * ```ts
 * import { createBrowserSnapshot, serverSnapshotFalse } from '@yaniverse/react/hooks/factory'
 * import { detectMac } from '@yaniverse/toolkit/browser'
 *
 * const useIsMac = createBrowserSnapshot(detectMac, serverSnapshotFalse)
 *
 * function Component() {
 *   const isMac = useIsMac()
 *   return <span>{isMac ? 'macOS' : '其他'}</span>
 * }
 * ```
 */
export function createBrowserSnapshot<T>(
  getSnapshot: () => T,
  getServerSnapshot: () => T = serverSnapshotFalse as () => T,
  subscribe: (onStoreChange: () => void) => () => void = noopSubscribe,
): () => T {
  return function useBrowserSnapshot() {
    return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  }
}

/**
 * 服务端默认快照：固定返回 `false`。
 *
 * 对绝大多数"环境探测类"Hook（如 `useIsMac` / `useIsWindows` / `useTouch`）而言，
 * 服务端无法访问浏览器 API，"不存在该能力"是稳妥的默认假设。
 *
 * 若某探测在服务端有不同默认值（例如服务端已知初始请求信息），应传入自定义 `getServerSnapshot`。
 *
 * @returns 固定返回 `false`
 *
 * @example
 * ```ts
 * const useIsMac = createBrowserSnapshot(detectMac, serverSnapshotFalse)
 * ```
 */
export function serverSnapshotFalse(): false {
  return false
}

/** 默认订阅器：不订阅任何 store，由调用方按需覆盖。 */
const noopSubscribe = () => noop
