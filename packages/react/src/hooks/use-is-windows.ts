import { detectWindows } from '@yaniverse/toolkit/browser'

import { createBrowserSnapshot, serverSnapshotFalse } from './factory/create-browser-snapshot.ts'

/**
 * 探测当前是否为 Windows 环境的 Hook。
 *
 * 客户端通过 {@link detectWindows} 一次性读取探测结果，
 * 服务端渲染时返回 `false` 以避免水合错误。
 *
 * 由于同一会话中操作系统判定不会变化，此 Hook 不订阅任何外部 store，
 * 返回值在组件挂载时确定后即保持稳定。
 *
 * @returns 当前是否为 Windows 环境
 *
 * @example
 * ```tsx
 * function KeyboardHint() {
 *   const isWindows = useIsWindows()
 *   return <kbd>{isWindows ? 'Ctrl + C' : '⌘ + C'}</kbd>
 * }
 * ```
 */
export const useIsWindows = createBrowserSnapshot(detectWindows, serverSnapshotFalse)
