import { afterEach, describe, expect, it, vi } from 'vitest'

import { debounce } from './debounce.ts'

afterEach(() => {
  vi.useRealTimers()
})

describe('debounce - trailing 模式（默认）', () => {
  it('延迟窗口内多次调用只执行一次，使用最后一次参数', () => {
    vi.useFakeTimers()
    const fn = vi.fn()
    const debounced = debounce(fn, 100)

    debounced('a')
    debounced('b')
    debounced('c')
    expect(fn).not.toHaveBeenCalled()

    vi.advanceTimersByTime(100)
    expect(fn).toHaveBeenCalledExactlyOnceWith('c')
  })

  it('间隔超过 delay 的两次调用各执行一次', () => {
    vi.useFakeTimers()
    const fn = vi.fn()
    const debounced = debounce(fn, 100)

    debounced('a')
    vi.advanceTimersByTime(100)
    debounced('b')
    vi.advanceTimersByTime(100)

    expect(fn).toHaveBeenNthCalledWith(1, 'a')
    expect(fn).toHaveBeenNthCalledWith(2, 'b')
  })
})

describe('debounce - leading', () => {
  it('leading=true 时首次调用立即执行', () => {
    vi.useFakeTimers()
    const fn = vi.fn()
    const debounced = debounce(fn, 100, { leading: true })

    debounced('x')
    expect(fn).toHaveBeenCalledExactlyOnceWith('x')
  })

  it('leading + trailing：单次调用只触发 leading，不补 trailing', () => {
    vi.useFakeTimers()
    const fn = vi.fn()
    const debounced = debounce(fn, 100, { leading: true, trailing: true })

    debounced('x')
    vi.advanceTimersByTime(100)

    expect(fn).toHaveBeenCalledExactlyOnceWith('x')
  })

  it('leading + trailing：窗口内存在后续调用时 trailing 以最后参数补一次', () => {
    vi.useFakeTimers()
    const fn = vi.fn()
    const debounced = debounce(fn, 100, { leading: true, trailing: true })

    debounced('x')
    debounced('y')
    vi.advanceTimersByTime(100)

    expect(fn).toHaveBeenNthCalledWith(1, 'x')
    expect(fn).toHaveBeenNthCalledWith(2, 'y')
    expect(fn).toHaveBeenCalledTimes(2)
  })
})

describe('debounce - maxWait', () => {
  it('持续高频调用时从首次调用起算 maxWait，到点强制执行一次', () => {
    vi.useFakeTimers()
    const fn = vi.fn()
    const debounced = debounce(fn, 100, { maxWait: 250 })

    debounced('1')
    vi.advanceTimersByTime(80)
    debounced('2')
    vi.advanceTimersByTime(80)
    debounced('3')
    vi.advanceTimersByTime(89)
    expect(fn).not.toHaveBeenCalled()

    vi.advanceTimersByTime(1)
    expect(fn).toHaveBeenCalledExactlyOnceWith('3')
  })
})

describe('debounce - cancel / flush / isPending', () => {
  it('isPending 反映挂起状态', () => {
    vi.useFakeTimers()
    const debounced = debounce(() => {}, 100)

    expect(debounced.isPending()).toBe(false)
    debounced()
    expect(debounced.isPending()).toBe(true)
    vi.advanceTimersByTime(100)
    expect(debounced.isPending()).toBe(false)
  })

  it('cancel 清除挂起且不执行', () => {
    vi.useFakeTimers()
    const fn = vi.fn()
    const debounced = debounce(fn, 100)

    debounced('a')
    debounced.cancel()
    vi.advanceTimersByTime(200)

    expect(fn).not.toHaveBeenCalled()
    expect(debounced.isPending()).toBe(false)
  })

  it('flush 立即执行挂起调用（最后一次参数）且不留残余定时器', () => {
    vi.useFakeTimers()
    const fn = vi.fn()
    const debounced = debounce(fn, 100)

    debounced('a')
    debounced('b')
    debounced.flush()

    expect(fn).toHaveBeenCalledExactlyOnceWith('b')
    vi.advanceTimersByTime(200)
    expect(fn).toHaveBeenCalledTimes(1)
  })
})

describe('debounce - 参数校验与 AbortSignal', () => {
  it('非法 delay 抛 RangeError（负数 / NaN / Infinity）', () => {
    expect(() => debounce(() => {}, -1)).toThrow(RangeError)
    expect(() => debounce(() => {}, Number.NaN)).toThrow(RangeError)
    expect(() => debounce(() => {}, Number.POSITIVE_INFINITY)).toThrow(RangeError)
  })

  it('signal 已 aborted 时调用不生效', () => {
    vi.useFakeTimers()
    const fn = vi.fn()
    const controller = new AbortController()
    controller.abort()

    const debounced = debounce(fn, 100, { signal: controller.signal })
    debounced('a')
    vi.advanceTimersByTime(200)

    expect(fn).not.toHaveBeenCalled()
  })

  it('等待中 abort 清除挂起调用', () => {
    vi.useFakeTimers()
    const fn = vi.fn()
    const controller = new AbortController()

    const debounced = debounce(fn, 100, { signal: controller.signal })
    debounced('a')
    controller.abort()
    vi.advanceTimersByTime(200)

    expect(fn).not.toHaveBeenCalled()
  })
})
