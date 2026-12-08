import { afterEach, describe, expect, it, vi } from 'vitest'

import { AbortError } from '../error/abort-error.ts'
import { sleep } from './sleep.ts'

afterEach(() => {
  vi.useRealTimers()
})

describe('sleep - 延迟语义', () => {
  it('指定毫秒数后 resolve（提前不 resolve）', async () => {
    vi.useFakeTimers()
    const pending = sleep(100)
    let resolved = false
    void pending.then(() => {
      resolved = true
    })

    await vi.advanceTimersByTimeAsync(99)
    expect(resolved).toBe(false)

    await vi.advanceTimersByTimeAsync(1)
    await expect(pending).resolves.toBeUndefined()
  })

  it('默认 3000ms', async () => {
    vi.useFakeTimers()
    const pending = sleep()
    await vi.advanceTimersByTimeAsync(2999)
    let resolved = false
    void pending.then(() => {
      resolved = true
    })
    await vi.advanceTimersByTimeAsync(1)
    await expect(pending).resolves.toBeUndefined()
    expect(resolved).toBe(true)
  })
})

describe('sleep - 非法输入与取消', () => {
  it('非有效数字 reject', async () => {
    await expect(sleep(Number.NaN)).rejects.toThrow('[sleep] 延迟时间必须为有效数字')
  })

  it('已 aborted 的 signal 立即 reject AbortError', async () => {
    const controller = new AbortController()
    controller.abort()

    const error = await sleep(100, controller.signal).catch((err: unknown) => err)
    expect(error).toBeInstanceOf(AbortError)
  })

  it('等待中 abort：reject AbortError 且定时器被清除（后续不再 resolve）', async () => {
    vi.useFakeTimers()
    const controller = new AbortController()
    const pending = sleep(1000, controller.signal)

    controller.abort()
    const error = await pending.catch((err: unknown) => err)
    expect(error).toBeInstanceOf(AbortError)

    // 原定时器已被清除：推进到原到期点不应产生第二次 settle
    await vi.advanceTimersByTimeAsync(1000)
    expect(vi.getTimerCount()).toBe(0)
  })
})
