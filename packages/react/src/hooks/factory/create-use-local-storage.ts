import { useCallback } from 'react'

import { attempt } from '@yaniverse/toolkit'
import type { StorageHelper } from '@yaniverse/toolkit/browser'

import { warning } from '#/utils/warning.ts'

import { useLatest } from '../use-latest.ts'
import type { LocalStorageError } from './storage-utils.ts'

/**
 * `createUseLocalStorage` 工厂选项。
 */
export type UseLocalStorageFactoryOptions = {
  /** key 命名空间前缀，会自动拼接在每次读写 key 之前。 */
  prefix?: string
  /** 写入失败时的回调（如 QuotaExceededError）。未提供时降级为开发环境 warning。 */
  onError?: (error: LocalStorageError) => void
}

/**
 * 创建一个命令式 localStorage 钩子工厂。
 *
 * 与响应式状态钩子 {@link createUseLocalStorageState} 不同，本工厂产生的
 * `useLocalStorage` 仅提供稳定的 `getItem` / `setItem` / `removeItem` 方法，
 * 不订阅存储变更、不触发组件重渲染，适用于「非响应式地直接操作 storage」的场景
 * （如退出登录时清除令牌）。
 *
 * `useLocalStorage` 是 `StorageHelper` 的 React 化薄封装，
 * 只注入 prefix 和 `useCallback` 稳定引用。
 * 序列化/反序列化请使用 {@link createUseLocalStorageState}。
 *
 * 前缀在工厂层固化，所有由该工厂产出的钩子实例共享同一命名空间；
 * 若要按模块进一步隔离，在应用层用不同前缀再包一层工厂即可。
 *
 * @param helper - 底层 {@link StorageHelper} 实例（来自 toolkit 的 `createStorageHelper`）
 * @param options - 工厂选项（prefix / onError）
 * @returns `useLocalStorage` 钩子
 *
 * @example
 * ```ts
 * import { createStorageHelper } from '@yaniverse/toolkit/browser'
 * import { createUseLocalStorage } from '@yaniverse/react/hooks/factory'
 *
 * const helper = createStorageHelper({ type: 'local' })
 * export const useLocalStorage = createUseLocalStorage(helper, { prefix: 'yaniverse:' })
 * ```
 */
export function createUseLocalStorage(helper: StorageHelper, options: UseLocalStorageFactoryOptions = {}) {
  const { prefix = '', onError: factoryOnError } = options
  const prefixKey = (key: string) => (prefix ? `${prefix}${key}` : key)

  function useLocalStorage() {
    const onErrorRef = useLatest(factoryOnError)

    const getItem = useCallback((key: string): string | null => {
      return helper.getItem(prefixKey(key))
    }, [])

    const setItem = useCallback((key: string, value: string): void => {
      const fullKey = prefixKey(key)
      const [error] = attempt(() => helper.setItem(fullKey, value))

      if (error) {
        if (onErrorRef.current) {
          onErrorRef.current({ phase: 'write', key: fullKey, error })
        } else {
          warning('useLocalStorage', `写入 storage 失败 (${fullKey}): ${(error as Error)?.message ?? error}`)
        }
      }
    }, [])

    const removeItem = useCallback((key: string) => {
      helper.removeItem(prefixKey(key))
    }, [])

    return { getItem, setItem, removeItem }
  }

  return useLocalStorage
}
