import { detectTouch } from '@yaniverse/toolkit/browser'

import { createBrowserSnapshot, serverSnapshotFalse } from './factory/create-browser-snapshot.ts'

/**
 * 探测当前环境是否支持触摸输入的 Hook。
 *
 * 客户端通过 {@link detectTouch} 一次性读取探测结果，
 * 服务端渲染时返回 `false` 以避免水合错误。
 *
 * 由于使用一次性快照语义，运行时插拔触摸设备不会触发重新渲染。
 * 如需响应运行时变化，请使用 `createBrowserSnapshot` 工厂传入真实的 `subscribe` 实现。
 *
 * @returns 当前环境是否支持触摸输入
 *
 * @example
 * ```tsx
 * function InteractionHint() {
 *   const isTouch = useTouch()
 *   return <p>{isTouch ? '触摸交互' : '鼠标/键盘交互'}</p>
 * }
 * ```
 */
export const useTouch = createBrowserSnapshot(detectTouch, serverSnapshotFalse)
