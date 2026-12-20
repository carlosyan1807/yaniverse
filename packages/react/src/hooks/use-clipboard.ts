import { useCallback, useState } from 'react'

import { isDOMExceptionNamed } from '@yaniverse/toolkit'

import { useLatest } from './use-latest.ts'
import { useTimeout } from './use-timeout.ts'

export enum UseClipboardError {
  NotSupported = 'NotSupported',
  PermissionDenied = 'PermissionDenied',
  Failed = 'Failed',
}

/**
 * useClipboard 配置项
 */
export interface UseClipboardOptions {
  /**
   * isCopied 状态的保持时间，单位为毫秒。
   * 超时后自动重置为 false。
   * @defaultValue `2000`
   */
  timeout?: number | undefined
  /** 复制成功后的回调。 */
  onCopy?: ((text: string) => void) | undefined
  /** 复制失败后的回调。 */
  onCopyError?: ((error: UseClipboardError) => void) | undefined
}

/**
 * useClipboard 返回值
 */
export interface UseClipboardReturn {
  /** 是否刚完成复制（timeout 后自动重置）。 */
  isCopied: boolean
  /** 最近一次操作的错误。 */
  error: UseClipboardError | null
  /** 当前环境是否支持剪贴板 API。 */
  supported: boolean
  /** 将文本复制到剪贴板，返回是否成功。 */
  copy: (text: string) => Promise<boolean>
  /** 手动重置 isCopied 和 error。 */
  reset: () => void
}

/**
 * 剪贴板复制钩子，提供复制操作与 UI 反馈状态。
 *
 * @param options - 配置项
 * @returns 复制控制与反馈状态
 *
 * @example
 * ```tsx
 * const { copy, isCopied, error, supported, reset } = useClipboard({ timeout: 1500 })
 *
 * <button onClick={() => copy('hello')} disabled={!supported}>
 *   {isCopied ? '已复制' : '复制'}
 * </button>
 * ```
 */
export function useClipboard(options?: UseClipboardOptions): UseClipboardReturn {
  const timeout = options?.timeout ?? 2000
  const onCopyRef = useLatest(options?.onCopy)
  const onErrorRef = useLatest(options?.onCopyError)

  const [isCopied, setIsCopied] = useState(false)
  const [error, setError] = useState<UseClipboardError | null>(null)

  const copiedTimer = useTimeout(
    () => {
      setIsCopied(false)
    },
    { timeout, manual: true },
  )

  const reset = useCallback(() => {
    copiedTimer.stop()
    setIsCopied(false)
    setError(null)
  }, [copiedTimer])

  const copy = useCallback(
    async (text: string) => {
      setError(null)

      try {
        if (!navigator?.clipboard?.writeText) {
          const err = UseClipboardError.NotSupported
          setError(err)
          onErrorRef.current?.(err)
          return false
        }

        await navigator.clipboard.writeText(text)

        setIsCopied(true)
        copiedTimer.start()
        onCopyRef.current?.(text)

        return true
      } catch (err) {
        const clipboardError = isDOMExceptionNamed(err, 'NotAllowedError')
          ? UseClipboardError.PermissionDenied
          : UseClipboardError.Failed

        setError(clipboardError)
        onErrorRef.current?.(clipboardError)

        return false
      }
    },
    [copiedTimer],
  )

  const supported = typeof navigator !== 'undefined' && !!navigator?.clipboard?.writeText

  return { isCopied, error, supported, copy, reset }
}
