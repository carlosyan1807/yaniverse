import { useCallback, useSyncExternalStore } from 'react'

import { isBoolean } from '@yaniverse/toolkit'
import type { MediaQueryHelper } from '@yaniverse/toolkit/browser'

import { warning } from '#/utils/warning.ts'

/**
 * 创建媒体查询 Hook 的工厂函数
 * @param helper - MediaQueryHelper 实例，提供媒体查询功能
 * @returns 返回一个可用的 useMediaQuery Hook
 */
export function createUseMediaQuery(helper: MediaQueryHelper) {
  function useMediaQuery(query: string, serverFallback: boolean) {
    const subscribe = useCallback((onStoreChange: VoidFunction) => helper.watch(query, () => onStoreChange()), [query])

    const getSnapshot = useCallback(() => {
      // 订阅前 helper 里还没有该 query 的 MediaQueryList（getMatches 会回落 false）；
      // 直接读原生 matchMedia，避免「首帧 false → 订阅回调 true」造成的闪断。
      const list = helper.getMediaQueryList(query)
      if (list) return list.matches
      if (typeof globalThis.window === 'undefined' || typeof globalThis.window.matchMedia !== 'function') {
        return false
      }
      return globalThis.window.matchMedia(query).matches
    }, [query])

    const getServerSnapshot = useCallback(() => {
      if (isBoolean(serverFallback)) return serverFallback

      warning('useMediaQuery', '服务端渲染时需要提供 serverFallback，否则可能导致水合错误')

      return false
    }, [serverFallback])

    return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  }

  return useMediaQuery
}
