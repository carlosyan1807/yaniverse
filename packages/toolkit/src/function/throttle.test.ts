import { afterEach, describe, expect, it, vi } from 'vitest'

import { throttle } from './throttle.ts'

afterEach(() => {
  vi.useRealTimers()
})

describe('throttle - 节流语义', () => {
  it('wait 窗口内连续调用：leading 立即一次，trailing 以最后参数收尾', () => {
    vi.useFakeTimers()
    const fn = vi.fn()
    const throttled = throttle(fn, 100)

    throttled('a')
    throttled('b')
    throttled('c')
    expect(fn).toHaveBeenCalledExactlyOnceWith('a')

    vi.advanceTimersByTime(100)
    expect(fn).toHaveBeenCalledTimes(2)
    expect(fn).toHaveBeenLastCalledWith('c')
  })

  it('持续触发不饿死：跨多个 wait 周期保底执行', () => {
    vi.useFakeTimers()
    const fn = vi.fn()
    const throttled = throttle(fn, 100)

    for (let i = 0; i < 10; i++) {
      throttled(i)
      vi.advanceTimersByTime(30)
    }

    // 300ms 内至少 3 个 wait 周期各保底一次（maxWait 机制）
    expect(fn.mock.calls.length).toBeGreaterThanOrEqual(3)
  })
})

describe('throttle - 选项与校验', () => {
  it('leading=false 时首次调用不立即执行', () => {
    vi.useFakeTimers()
    const fn = vi.fn()
    const throttled = throttle(fn, 100, { leading: false })

    throttled('a')
    expect(fn).not.toHaveBeenCalled()

    vi.advanceTimersByTime(100)
    expect(fn).toHaveBeenCalledExactlyOnceWith('a')
  })

  it('非法 wait 抛 RangeError（负数 / Infinity / NaN）', () => {
    expect(() => throttle(() => {}, -1)).toThrow(RangeError)
    expect(() => throttle(() => {}, Number.POSITIVE_INFINITY)).toThrow(RangeError)
    expect(() => throttle(() => {}, Number.NaN)).toThrow(RangeError)
  })
})
