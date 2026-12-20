import { isNull } from '../predicate/index.ts'

export type DebounceOptions = {
  /**
   * 是否在延迟开始时立即调用函数。
   * @defaultValue `false`
   */
  leading?: boolean
  /**
   * 是否在延迟结束后调用函数。
   * @defaultValue `true`
   */
  trailing?: boolean
  /**
   * 最大等待时间（毫秒）。连续触发时，保证在此时间内至少执行一次。
   */
  maxWait?: number
  /**
   * 可选的 {@link AbortSignal} 对象，用于取消防抖操作。
   */
  signal?: AbortSignal
}

export type DebouncedFunction<Args extends unknown[]> = {
  (...args: Args): void
  /** 取消防抖，清除所有挂起的定时器，不执行 fn。 */
  cancel: () => void
  /** 立即执行挂起的调用（使用最后一次传入的参数），若无挂起则不执行。 */
  flush: () => void
  /** 是否存在挂起的定时器。 */
  isPending: () => boolean
}

/**
 * 创建一个防抖函数，在最后一次调用后延迟指定时间再执行。
 *
 * 支持 leading/trailing 边缘触发、maxWait 最大等待、AbortSignal 取消。
 * leading + trailing 同时启用时，单次调用仅触发 leading；
 * 仅当延迟期间存在后续调用时，trailing 才会触发。
 *
 * @typeParam Args - 目标函数的参数类型元组。
 * @param fn - 要防抖的目标函数。
 * @param delay - 延迟时间（毫秒），默认 150。
 * @param options - 防抖选项。
 * @returns 防抖后的函数，附带 cancel、flush、isPending 方法。
 *
 * @example
 * ```ts
 * const debouncedSave = debounce((value: string) => save(value), 300)
 * input.addEventListener('input', (e) => debouncedSave(e.target.value))
 *
 * debouncedSave.cancel()
 * debouncedSave.flush()
 * debouncedSave.isPending() // => false
 * ```
 */
export function debounce<Args extends unknown[]>(
  fn: (...args: Args) => void,
  delay = 150,
  options: DebounceOptions = {},
): DebouncedFunction<Args> {
  if (!Number.isFinite(delay) || delay < 0) {
    throw new RangeError(`[debounce] 'delay' 必须是非负有限数值，收到: ${delay}`)
  }

  const { leading = false, trailing = true, maxWait, signal } = options

  let timer: ReturnType<typeof globalThis.setTimeout> | null = null
  let maxTimer: ReturnType<typeof globalThis.setTimeout> | null = null
  let lastArgs: Args | null = null
  let leadingInvoked = false

  const clearTimers = () => {
    if (!isNull(timer)) {
      globalThis.clearTimeout(timer)
      timer = null
    }
    if (!isNull(maxTimer)) {
      globalThis.clearTimeout(maxTimer)
      maxTimer = null
    }
  }

  const reset = () => {
    clearTimers()
    lastArgs = null
    leadingInvoked = false
  }

  const invoke = () => {
    const args = lastArgs
    reset()
    if (args) {
      fn(...args)
    }
  }

  const debounced: DebouncedFunction<Args> = Object.assign(
    (...args: Args) => {
      if (signal?.aborted) return

      lastArgs = args

      if (leading && isNull(timer) && !leadingInvoked) {
        leadingInvoked = true
        fn(...args)
        lastArgs = null
      }

      if (!isNull(timer)) {
        globalThis.clearTimeout(timer)
      }
      timer = globalThis.setTimeout(() => {
        if (trailing && lastArgs) {
          fn(...lastArgs)
        }
        reset()
      }, delay)

      if (maxWait !== undefined && isNull(maxTimer)) {
        maxTimer = globalThis.setTimeout(() => {
          invoke()
        }, maxWait)
      }
    },
    {
      cancel: () => {
        reset()
      },
      flush: () => {
        if (lastArgs) {
          invoke()
        } else {
          reset()
        }
      },
      isPending: () => !isNull(timer),
    },
  )

  if (signal && !signal.aborted) {
    signal.addEventListener('abort', () => reset(), { once: true })
  }

  return debounced
}
