type StorageEventCallback = (event: StorageEvent) => void

// ---- Storage 可用性检测 ----

/** 类型守卫：判断当前 storage 是否为原生 Storage API */
function isNativeStorage(storage: Storage | Map<string, string>): storage is Storage {
  return !(storage instanceof Map)
}

/**
 * 检测当前运行环境是否可用原生 Storage API。
 *
 * SSR 安全：在无 `window` 对象的环境（如 Node.js）中直接返回 Map fallback。
 *
 * @param useSession - 是否使用 sessionStorage（否则用 localStorage）
 * @returns 原生 Storage 实例或 Map fallback
 */
function checkStorageAvailability(useSession: boolean): Storage | Map<string, string> {
  if (typeof globalThis.window === 'undefined') {
    return new Map<string, string>()
  }

  try {
    const s = useSession ? globalThis.window.sessionStorage : globalThis.window.localStorage
    const x = '__storage_test__'
    s.setItem(x, x)
    s.removeItem(x)
    return s
  } catch {
    return new Map<string, string>()
  }
}

// ---- 导出类型 ----

/**
 * 存储助手初始化选项。
 */
export type StorageOptions = {
  /** 存储类型，`'local'` 或 `'session'`，默认为 `'local'` */
  type?: 'local' | 'session'
}

/**
 * 浏览器存储包装器。
 *
 * 提供对 `localStorage` / `sessionStorage` 的类型安全封装，
 * 并支持同标签页内变更通知（合成 `StorageEvent`）。
 * 在 SSR 或无 Storage API 支持时自动回退为内存 Map。
 */
export type StorageHelper = {
  // ---- CRUD ----

  /**
   * 获取存储值。
   *
   * @param key - 存储 key
   * @returns 字符串值；不存在时返回 `null`
   *
   * @example
   * const token = storage.getItem('token') // 'abc123' | null
   */
  getItem: (key: string) => string | null

  /**
   * 设置存储值。
   *
   * **注意**：同标签页内会直接调用对应 key 的 `watch` 回调，
   * 构造包含新旧值的完整 `StorageEvent`。
   * 原生 `localStorage.setItem` 仅在**跨**标签页时触发浏览器事件，
   * 因此这是有意为之的行为差异。
   *
   * 当存储空间满时会抛出 `QuotaExceededError`，调用方应自行捕获。
   *
   * @param key - 存储 key
   * @param value - 字符串值
   *
   * @example
   * storage.setItem('token', 'abc123')
   */
  setItem: (key: string, value: string) => void

  /**
   * 删除指定 key 的存储值。
   *
   * 同标签页内会直接调用对应 key 的 `watch` 回调，
   * `newValue` 为 `null`。
   *
   * @param key - 存储 key
   *
   * @example
   * storage.removeItem('token')
   */
  removeItem: (key: string) => void

  /**
   * 清空当前存储空间内的所有条目。
   *
   * 会通知所有 `watch` 的 key，回调中的 `newValue` 均为 `null`。
   *
   * @example
   * storage.clear()
   */
  clear: () => void

  // ---- 查询 ----

  /**
   * 获取存储空间中的所有 key。
   *
   * @returns key 列表
   *
   * @example
   * storage.keys() // ['token', 'theme', 'lang']
   */
  keys: () => string[]

  /**
   * 存储条目数量。
   *
   * 映射原生 `Storage.length`。Map fallback 模式返回 `Map.size`。
   *
   * @example
   * storage.length // 3
   */
  get length(): number

  // ---- 事件 ----

  /**
   * 监听指定 key 的存储变更，返回取消监听函数。
   *
   * 触发来源：
   * - 同标签页通过 `setItem` / `removeItem` / `clear` 直接回调
   * - 跨标签页的浏览器原生 `storage` 事件
   *
   * 回调接收完整的 `StorageEvent`（含 `oldValue`、`newValue`、
   * `storageArea`、`url`），与原生事件一致。
   *
   * @param key - 要监听的 key
   * @param callback - 变更回调，接收原生 {@link StorageEvent}
   * @returns 取消监听函数，调用后该回调不再接收变更通知
   *
   * @example
   * const stop = storage.watch('token', (event) => {
   *   console.log('token 变更: %s -> %s', event.oldValue, event.newValue)
   * })
   * stop()
   */
  watch: (key: string, callback: StorageEventCallback) => () => void

  /**
   * 获取当前所有被监听的 key 列表。
   *
   * 区别于 {@link keys}，这里返回的是通过 {@link watch} 监听的 key，
   * 而非存储空间中的 key。
   *
   * @returns 监听 key 列表
   *
   * @example
   * storage.watch('token', cb)
   * storage.watch('theme', cb)
   * storage.watchedKeys() // ['token', 'theme']
   */
  watchedKeys: () => string[]

  /**
   * 获取指定 key 的监听器数量。
   *
   * @param key - 已监听的 key
   * @returns 监听器数量，未监听时返回 `0`
   *
   * @example
   * storage.listenerCount('token') // 2
   */
  listenerCount: (key: string) => number

  // ---- 生命周期 ----

  /**
   * 移除所有监听器并清理内部状态。
   *
   * **不影响存储中的数据。** 调用后可安全丢弃该实例，
   * 后续 `watch` 会重建监听。
   *
   * @remarks
   * 对于应用级单例，通常无需调用此方法，
   * 其生命周期通常与应用一致。
   * 该方法适用于调用方负责管理生命周期的场景，
   * 例如测试清理、微前端卸载或 Storybook 等。
   *
   * @example
   * storage.dispose()
   */
  dispose: () => void
}

/**
 * 创建一个浏览器存储包装器。
 *
 * 在浏览器环境中使用原生 `localStorage` / `sessionStorage`，
 * 在 SSR 或无 Storage 支持时自动回退为内存 Map。
 * 同标签页内变更通过直接回调通知，跨标签页变更通过浏览器原生 `storage` 事件。
 *
 * @param options - 初始化选项
 * @param options.type - 存储类型，`'local'` 或 `'session'`，默认为 `'local'`
 * @returns {@link StorageHelper} 实例
 *
 * @example
 * ```ts
 * import { createStorageHelper } from '@yaniverse/toolkit/browser'
 *
 * const storage = createStorageHelper({ type: 'local' })
 *
 * // 基本 CRUD
 * storage.setItem('token', 'abc123')
 * console.log(storage.getItem('token')) // 'abc123'
 * storage.removeItem('token')
 *
 * // 查询
 * storage.keys()          // ['theme']
 * storage.length          // 1
 *
 * // 事件监听
 * const stop = storage.watch('theme', (event) => {
 *   console.log('theme: %s -> %s', event.oldValue, event.newValue)
 * })
 * storage.watchedKeys()   // ['theme']
 * storage.listenerCount('theme') // 1
 * stop()
 *
 * storage.clear()         // 通知所有 watcher
 * storage.dispose()
 * ```
 */
export function createStorageHelper(options: StorageOptions = {}): StorageHelper {
  const { type = 'local' } = options
  const useSessionStorage = type === 'session'
  const storage: Storage | Map<string, string> = checkStorageAvailability(useSessionStorage)
  const listeners = new Map<string, Set<StorageEventCallback>>()
  let eventHandler: StorageEventCallback | null = null

  // ---- 内部工具 ----

  const startListener = () => {
    if (eventHandler || !isNativeStorage(storage)) return

    eventHandler = (event) => {
      if (event.key) {
        const cbs = listeners.get(event.key)
        if (cbs) {
          for (const cb of cbs) {
            cb(event)
          }
        }
      }
    }

    globalThis.window.addEventListener('storage', eventHandler)
  }

  const stopListener = () => {
    if (!eventHandler) return

    globalThis.window.removeEventListener('storage', eventHandler)
    eventHandler = null
  }

  const storageArea = isNativeStorage(storage)
    ? useSessionStorage
      ? globalThis.window.sessionStorage
      : globalThis.window.localStorage
    : null

  /**
   * 构造 StorageEvent 并通知指定 key 的所有监听回调。
   *
   * `storageArea` 在原生 Storage 模式下为实际的 `localStorage` 或 `sessionStorage`，
   * Map fallback 模式下为 `null`。
   * SSR 环境（`StorageEvent` 构造函数不可用）时构造等价对象。
   */
  const notify = (key: string, oldValue: string | null, newValue: string | null) => {
    const cbs = listeners.get(key)
    if (!cbs) return

    let event: StorageEvent

    if (typeof StorageEvent === 'function') {
      event = new StorageEvent('storage', {
        key,
        oldValue,
        newValue,
        storageArea,
        url: globalThis.location?.href ?? '',
      })
    } else {
      event = { type: 'storage', key, oldValue, newValue, storageArea: null, url: '' } as StorageEvent
    }

    for (const cb of cbs) {
      cb(event)
    }
  }

  // ---- CRUD ----

  const getItem = (key: string): string | null => {
    if (isNativeStorage(storage)) {
      return storage.getItem(key)
    }
    return storage.get(key) ?? null
  }

  const setItem = (key: string, value: string) => {
    const oldValue = getItem(key)

    if (isNativeStorage(storage)) {
      storage.setItem(key, value)
    } else {
      storage.set(key, value)
    }

    notify(key, oldValue, value)
  }

  const removeItem = (key: string) => {
    const oldValue = getItem(key)

    if (isNativeStorage(storage)) {
      storage.removeItem(key)
    } else {
      storage.delete(key)
    }

    notify(key, oldValue, null)
  }

  const clear = () => {
    storage.clear()

    // 通知所有被 watch 的 key
    for (const key of listeners.keys()) {
      notify(key, null, null)
    }
  }

  // ---- 查询 ----

  const keys = (): string[] => {
    if (isNativeStorage(storage)) {
      const result: string[] = []
      for (let i = 0; i < storage.length; i++) {
        const k = storage.key(i)
        if (k !== null) result.push(k)
      }
      return result
    }
    return Array.from(storage.keys())
  }

  const getLength = (): number => {
    if (isNativeStorage(storage)) {
      return storage.length
    }
    return storage.size
  }

  // ---- 事件 ----

  const watch = (key: string, callback: StorageEventCallback) => {
    if (!eventHandler) startListener()

    let cbs = listeners.get(key)
    if (!cbs) {
      cbs = new Set()
      listeners.set(key, cbs)
    }
    cbs.add(callback)

    return () => {
      cbs.delete(callback)
      if (cbs.size === 0) {
        listeners.delete(key)
      }
      if (listeners.size === 0) stopListener()
    }
  }

  const watchedKeys = () => Array.from(listeners.keys())

  const listenerCount = (key: string) => listeners.get(key)?.size ?? 0

  // ---- 生命周期 ----

  const dispose = () => {
    stopListener()
    listeners.clear()
  }

  return {
    getItem,
    setItem,
    removeItem,
    clear,
    keys,
    get length() {
      return getLength()
    },
    watch,
    watchedKeys,
    listenerCount,
    dispose,
  }
}
