/**
 * 浏览器 document 的最小安全子集类型。
 *
 * 仅声明 viewport 监听器（visibility 通道）会读取的字段：
 * `visibilityState` + 事件注册。新增需要应在此类型显式补声明。
 *
 * @see {@link getDocument} 安全读取全局 document 的入口
 */
export type SafeDocument = {
  /** `document.visibilityState`，页面可见性，`'visible'` 或 `'hidden'` */
  visibilityState?: string
  /** `document.addEventListener`，注册事件 */
  addEventListener?: EventTarget['addEventListener']
  /** `document.removeEventListener`，移除事件 */
  removeEventListener?: EventTarget['removeEventListener']
}

/**
 * 安全地获取浏览器 document 对象。
 *
 * 在 SSR 或其他非浏览器环境（无 `globalThis.document`）中返回 `undefined`。
 * 返回值收窄为 {@link SafeDocument} 子集类型，让消费方仅能看到显式声明的字段。
 *
 * @returns 浏览器环境返回 document 的安全子集；非浏览器环境返回 `undefined`。
 *
 * @example
 * ```ts
 * const doc = getDocument()
 * if (doc?.visibilityState === 'visible') {
 *   console.log('页面可见')
 * }
 * ```
 */
export function getDocument(): SafeDocument | undefined {
  if (typeof globalThis.document === 'undefined') return undefined
  return globalThis.document as unknown as SafeDocument
}
