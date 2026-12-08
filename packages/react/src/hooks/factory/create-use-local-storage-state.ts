import { useCallback, useDebugValue, useMemo, useSyncExternalStore } from 'react'

import { attempt } from '@yaniverse/toolkit'
import type { StorageHelper } from '@yaniverse/toolkit/browser'

import { warning } from '#/utils/warning.ts'

import { useLatest } from '../use-latest.ts'
import type { LocalStorageError } from './storage-utils.ts'
import { defaultDeserialize, defaultSerialize } from './storage-utils.ts'

/**
 * `createUseLocalStorageState` 工厂选项。
 */
export type UseLocalStorageStateFactoryOptions = {
  /** key 命名空间前缀，会自动拼接在每次读写 key 之前。 */
  prefix?: string
  /**
   * 工厂级默认序列化（写入前），调用级 `options.serialize` 可覆盖。
   * 不传时退化为 `JSON.stringify`。
   */
  serialize?: <T>(value: T) => string
  /**
   * 工厂级默认反序列化（读取后），调用级 `options.deserialize` 可覆盖。
   * 不传时退化为 `JSON.parse` + 意图标记语义。
   */
  deserialize?: <T>(raw: string | null) => T
  /**
   * 读盘后是否在内存中记忆解析结果以稳定 `getSnapshot` 引用。
   *
   * 开启时（默认），同一次渲染内若 storage 未变则 `getSnapshot` 返回同一引用，
   * 避免 `useSyncExternalStore` 无限重渲染。关闭时每次调用都会重新从 storage 读取并解析。
   */
  memoize?: boolean
}

/**
 * `useLocalStorageState` 钩子配置项。
 */
export type UseLocalStorageStateOptions<T> = {
  /** 初始值，支持惰性函数形式（对齐 `useState`），解析结果引用会被固化以满足 SSR 稳定要求。 */
  initialValue: T | (() => T)
  /**
   * 调用时指定的前缀，覆盖工厂级 `prefix`。
   * 应用层常用「工厂再包装」固化命名空间，一般无需逐次传。
   */
  prefix?: string
  /** 自定义序列化（写入前）。默认 `JSON.stringify`。 */
  serialize?: (value: T) => string
  /**
   * 自定义反序列化（读取后）。默认 `JSON.parse` + 意图标记语义：
   * - 无 key → 回退 initialValue
   * - 存了 JSON `null` → 视为删除，回退 initialValue
   * - 坏数据 → 回退 initialValue 并触发 `onError`
   */
  deserialize?: (raw: string | null) => T
  /** 读取（解析）或写入失败时的回调。未提供时降级为开发环境 warning。 */
  onError?: (error: LocalStorageError) => void
}

/**
 * `useLocalStorageState` 返回值。
 */
export type UseLocalStorageStateReturn<T> = readonly [
  value: T,
  setValue: (value: T | ((prev: T) => T)) => void,
  actions: { remove: () => void },
]

/**
 * 内存快照条目：原始字符串与解析后的值成对保存，
 * 保证 `getSnapshot` 引用稳定（避免 useSyncExternalStore 无限重渲染）。
 */
type SnapshotEntry = { raw: string | null; parsed: unknown }

/**
 * 创建一个响应式 localStorage 状态钩子工厂。
 *
 * 基于 React `useSyncExternalStore`：
 * - 通过 `helper.watch` 订阅同标签页 / 跨标签页的存储变更
 * - 写入时先乐观更新内存快照再落盘；落盘失败保留意图值并上报告警
 * - 序列化默认 `JSON.stringify` / 反序列化默认 `JSON.parse`（经 `attempt` 包裹错误信号交还调用方）
 *
 * 前缀在工厂层固化（调用时 `prefix` 可覆盖），所有实例共享同一命名空间与快照域。
 *
 * @param helper - 底层 {@link StorageHelper} 实例
 * @param factoryOptions - 工厂选项（prefix / serialize / deserialize / memoize）
 * @returns `useLocalStorageState` 钩子
 *
 * @example
 * ```ts
 * import { createStorageHelper } from '@yaniverse/toolkit/browser'
 * import { createUseLocalStorageState } from '@yaniverse/react/hooks/factory'
 *
 * const helper = createStorageHelper({ type: 'local' })
 * const useLocalStorageState = createUseLocalStorageState(helper, { prefix: 'yaniverse:' })
 *
 * // 组件内
 * const [theme, setTheme, { remove }] = useLocalStorageState('theme', {
 *   initialValue: 'dark',
 *   onError: ({ phase, key, error }) => console.error(phase, key, error),
 * })
 * ```
 */
export function createUseLocalStorageState(
  helper: StorageHelper,
  factoryOptions: UseLocalStorageStateFactoryOptions = {},
) {
  const factoryPrefix = factoryOptions.prefix ?? ''
  const factorySerialize = factoryOptions.serialize
  const factoryDeserialize = factoryOptions.deserialize
  const memoize = factoryOptions.memoize !== false
  const snapshotMap = memoize ? new Map<string, SnapshotEntry>() : null

  function useLocalStorageState<T>(
    key: string,
    options: UseLocalStorageStateOptions<T>,
  ): UseLocalStorageStateReturn<T> {
    const fullKey = `${factoryPrefix}${options.prefix ?? ''}${key}`

    // biome-ignore lint/correctness/useExhaustiveDependencies: 仅初始化一次：initialValue 引用变化不应重置状态（与 useState 行为一致）
    const resolvedInitial = useMemo<T>(
      () => (typeof options.initialValue === 'function' ? (options.initialValue as () => T)() : options.initialValue),
      [],
    )

    const onErrorRef = useLatest(options.onError)

    const serializer = useMemo<(value: T) => string>(
      () => options.serialize ?? factorySerialize ?? (defaultSerialize as (value: T) => string),
      [options.serialize],
    )

    const deserializerRef = useLatest(options.deserialize ?? factoryDeserialize)

    const readAndMemoize = useCallback((): T => {
      const raw = helper.getItem(fullKey)

      if (raw === null) {
        // 无 key：优先快照，否则 initialValue；并自愈写回 storage。
        const recovered = (snapshotMap?.get(fullKey)?.parsed as T) ?? resolvedInitial
        if (snapshotMap) snapshotMap.set(fullKey, { raw: null, parsed: recovered })
        const [err] = attempt(() => helper.setItem(fullKey, serializer(recovered)))
        if (err) {
          if (onErrorRef.current) onErrorRef.current({ phase: 'write', key: fullKey, error: err })
          else warning('useLocalStorageState', `自愈写回失败 (${fullKey}): ${(err as Error)?.message ?? err}`)
        }
        return recovered
      }

      // 自定义反序列化器
      if (deserializerRef.current) {
        const [deserErr, deserialized] = attempt(() => deserializerRef.current?.(raw))
        if (deserErr) {
          if (onErrorRef.current) onErrorRef.current({ phase: 'read', key: fullKey, error: deserErr })
          else
            warning(
              'useLocalStorageState',
              `自定义反序列化失败 (${fullKey}): ${(deserErr as Error)?.message ?? deserErr}`,
            )
          return (snapshotMap?.get(fullKey)?.parsed as T) ?? resolvedInitial
        }

        if (deserialized === null) {
          if (snapshotMap) snapshotMap.delete(fullKey)
          return resolvedInitial
        }

        if (snapshotMap) snapshotMap.set(fullKey, { raw, parsed: deserialized })
        return deserialized as T
      }

      // 默认反序列化路径（JSON + 意图标记）
      const result = defaultDeserialize<T>(raw, resolvedInitial)
      if (result.intent === 'corrupt') {
        if (onErrorRef.current) onErrorRef.current({ phase: 'read', key: fullKey, error: new Error('corrupt JSON') })
        else warning('useLocalStorageState', `解析 storage 失败 (${fullKey})`)
        return (snapshotMap?.get(fullKey)?.parsed as T) ?? resolvedInitial
      }

      if (result.intent === 'removed') {
        if (snapshotMap) snapshotMap.delete(fullKey)
        return resolvedInitial
      }

      if (snapshotMap) snapshotMap.set(fullKey, { raw, parsed: result.value })
      return result.value
    }, [fullKey, resolvedInitial, serializer])

    const subscribe = useCallback(
      (onStoreChange: () => void) => {
        const stopHelper = helper.watch(fullKey, (event) => {
          const raw = event.newValue
          if (!snapshotMap) {
            onStoreChange()
            return
          }

          if (raw === null) {
            snapshotMap.delete(fullKey)
            onStoreChange()
            return
          }

          // 自定义反序列化器
          if (deserializerRef.current) {
            const [deserErr, deserialized] = attempt(() => deserializerRef.current?.(raw))
            if (deserErr) {
              if (onErrorRef.current) onErrorRef.current({ phase: 'read', key: fullKey, error: deserErr })
              else
                warning(
                  'useLocalStorageState',
                  `跨标签页自定义反序列化失败 (${fullKey}): ${(deserErr as Error)?.message ?? deserErr}`,
                )
              onStoreChange()
              return
            }
            if (deserialized === null) {
              snapshotMap.delete(fullKey)
            } else {
              snapshotMap.set(fullKey, { raw, parsed: deserialized })
            }
            onStoreChange()
            return
          }

          // 默认反序列化路径
          const result = defaultDeserialize<T>(raw, resolvedInitial)
          if (result.intent === 'ok') snapshotMap.set(fullKey, { raw, parsed: result.value })
          else if (result.intent === 'removed') snapshotMap.delete(fullKey)
          // corrupt 时不更新快照，保留上次成功值

          onStoreChange()
        })

        return stopHelper
      },
      [fullKey, resolvedInitial],
    )

    const getSnapshot = useCallback((): T => {
      const entry = snapshotMap?.get(fullKey)
      if (entry) return entry.parsed as T
      return readAndMemoize()
    }, [fullKey, readAndMemoize])

    const getServerSnapshot = useCallback((): T => resolvedInitial, [resolvedInitial])

    const setValue = useCallback(
      (value: T | ((prev: T) => T)) => {
        const prev = getSnapshot()
        const next = typeof value === 'function' ? (value as (prev: T) => T)(prev) : value

        const [serErr, raw] = attempt(() => serializer(next))
        if (serErr) {
          if (onErrorRef.current) onErrorRef.current({ phase: 'write', key: fullKey, error: serErr })
          else warning('useLocalStorageState', `序列化失败 (${fullKey}): ${(serErr as Error)?.message ?? serErr}`)
          return
        }

        const [writeErr] = attempt(() => helper.setItem(fullKey, raw as string))
        if (writeErr) {
          if (onErrorRef.current) onErrorRef.current({ phase: 'write', key: fullKey, error: writeErr })
          else
            warning(
              'useLocalStorageState',
              `写入 storage 失败 (${fullKey}): ${(writeErr as Error)?.message ?? writeErr}`,
            )
          return
        }
        // 写盘成功：helper.setItem 同步触发 helper.watch，
        // 回调中已更新 snapshotMap 并调用 onStoreChange 触发 React 重渲染。
      },
      [fullKey, getSnapshot, serializer],
    )

    const remove = useCallback(() => {
      const [err] = attempt(() => helper.removeItem(fullKey))
      if (err) {
        if (onErrorRef.current) onErrorRef.current({ phase: 'write', key: fullKey, error: err })
        else warning('useLocalStorageState', `删除 storage key 失败 (${fullKey}): ${(err as Error)?.message ?? err}`)
        return
      }
      // 删除成功：helper.removeItem 同步触发 helper.watch，
      // 回调中已清 snapshotMap 并调用 onStoreChange 触发 React 重渲染。
    }, [fullKey])

    const value = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
    useDebugValue(value)

    return [value, setValue, { remove }] as const
  }

  return useLocalStorageState
}
