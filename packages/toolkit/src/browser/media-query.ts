/** 媒体查询状态变化回调 */
type MediaQueryCallback = (matches: boolean) => void

/** 内部缓存条目，管理单个媒体查询的监听状态和监听者集合 */
type MediaQueryEntry = {
  /** 原生 MediaQueryList 实例 */
  mql: MediaQueryList
  /** 当前监听该查询的回调集合 */
  callbacks: Set<MediaQueryCallback>
  /** 绑定到 mql 的事件处理函数，用于统一分发 */
  eventHandler: (e: MediaQueryListEvent) => void
}

/**
 * Media Query 监听器管理器。
 *
 * 用于集中管理多个媒体查询监听，避免为相同的 media query 创建多个
 * `MediaQueryList` 实例和事件监听器。
 */
export type MediaQueryHelper = {
  /**
   * 监听指定媒体查询状态变化，返回取消监听函数。
   *
   * 当媒体查询状态发生变化时，会调用对应的回调函数。
   * 首次监听时会立即同步当前匹配状态。
   * SSR 环境下不会实际监听，回调 `false` 后返回空操作函数。
   *
   * @param query CSS Media Query 查询字符串
   * @param callback 状态变化时触发的回调函数
   * @returns 取消监听函数。多次调用是安全的（幂等）。
   *
   * @example
   * const stop = helper.watch('(prefers-color-scheme: dark)', (matches) => {
   *   console.log('Dark mode:', matches)
   * })
   *
   * // 取消监听
   * stop()
   */
  watch: (query: string, callback: MediaQueryCallback) => () => void
  /**
   * 获取指定媒体查询对应的 MediaQueryList 实例。
   *
   * @param query CSS Media Query 查询字符串
   * @returns 已注册的 MediaQueryList 实例，如果不存在则返回 `undefined`
   *
   * @example
   * const mql = helper.getMediaQueryList('(min-width: 768px)')
   *
   * console.log(mql?.matches)
   */
  getMediaQueryList: (query: string) => MediaQueryList | undefined
  /**
   * 获取指定媒体查询当前是否匹配。
   *
   * @param query CSS Media Query 查询字符串
   * @returns 当前匹配状态，不存在对应查询时返回 `false`
   *
   * @example
   * const isMobile = helper.getMatches('(max-width: 768px)')
   */
  getMatches: (query: string) => boolean
  /**
   * 获取当前已注册的所有媒体查询。
   *
   * @returns 已创建监听的 Media Query 查询字符串数组
   *
   * @example
   * const queries = helper.getQueries()
   * // ['(prefers-color-scheme: dark)', '(max-width: 768px)']
   */
  getQueries: () => string[]
  /**
   * 获取指定媒体查询的监听器数量。
   *
   * @param query CSS Media Query 查询字符串
   * @returns 当前监听该查询的回调数量
   *
   * @example
   * const count = helper.getCount('(prefers-reduced-motion: reduce)')
   * // 2
   */
  getCount: (query: string) => number
  /**
   * 移除所有已注册的事件监听器，并清空内部缓存。
   * 调用后，所有监听将不再收到变更通知。
   * 但实例本身仍可继续使用，后续调用 watch 会重新创建监听。
   *
   * @remarks
   * 对于应用级单例，通常无需调用此方法，
   * 其生命周期通常与应用一致。
   * 该方法适用于调用方负责管理生命周期的场景，
   * 例如测试清理、微前端卸载或 Storybook 等。
   * @example
   * const helper = createMediaQueryHelper()
   *
   * helper.watch('(dark-mode)', callback)
   *
   * helper.dispose()
   */
  dispose: () => void
}

/**
 * 创建一个 Media Query 状态管理器。
 *
 * 该工具基于浏览器原生 `window.matchMedia` API，
 * 提供媒体查询监听、状态读取以及资源清理能力。
 *
 * SSR 安全：在无 `window` 的环境（如 Node.js）中首次 `watch` 调用
 * 会回调 `false` 后返回空操作函数。
 *
 * 同一个 query 会共享同一个 `MediaQueryList` 实例和事件监听器，
 * 多个监听者只会增加回调数量，不会重复绑定浏览器事件。
 *
 * @returns Media Query 管理器实例
 *
 * @example
 * const mediaQuery = createMediaQueryHelper()
 *
 * const stop = mediaQuery.watch(
 *   '(prefers-color-scheme: dark)',
 *   (matches) => {
 *     console.log(matches ? 'Dark mode' : 'Light mode')
 *   },
 * )
 *
 * stop()
 */
export function createMediaQueryHelper(): MediaQueryHelper {
  const queries = new Map<string, MediaQueryEntry>()

  const watch = (query: string, callback: MediaQueryCallback) => {
    let entry = queries.get(query)

    if (!entry) {
      if (typeof globalThis.window === 'undefined') {
        // SSR 环境：无法订阅，仅回调 false 后返回空操作
        callback(false)
        return () => undefined
      }

      const mql = globalThis.window.matchMedia(query)
      const callbacks = new Set<MediaQueryCallback>()
      const eventHandler = (e: MediaQueryListEvent) => {
        for (const cb of callbacks) {
          cb(e.matches)
        }
      }

      mql.addEventListener('change', eventHandler)

      entry = { mql, callbacks, eventHandler }
      queries.set(query, entry)
    }

    entry.callbacks.add(callback)
    callback(entry.mql.matches)

    return () => {
      entry.callbacks.delete(callback)
      if (entry.callbacks.size === 0) {
        entry.mql.removeEventListener('change', entry.eventHandler)
        queries.delete(query)
      }
    }
  }

  const getMediaQueryList = (query: string) => queries.get(query)?.mql
  const getMatches = (query: string) => queries.get(query)?.mql.matches ?? false
  const getQueries = () => Array.from(queries.keys())
  const getCount = (query: string) => queries.get(query)?.callbacks.size ?? 0

  const dispose = () => {
    for (const { mql, eventHandler } of queries.values()) {
      mql.removeEventListener('change', eventHandler)
    }
    queries.clear()
  }

  return { watch, getMediaQueryList, getMatches, getQueries, getCount, dispose }
}
