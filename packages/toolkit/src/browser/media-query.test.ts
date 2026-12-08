// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'

import { createMediaQueryHelper } from './media-query.ts'

/** 构造一个可控的 matchMedia mock，返回带 addEventListener/removeEventListener 的 MQL */
function mockMatchMedia(initialMatches: boolean) {
  let matches = initialMatches
  const handlers = new Set<(e: MediaQueryListEvent) => void>()

  const mql = {
    get matches() {
      return matches
    },
    onchange: null as ((e: MediaQueryListEvent) => void) | null,
    addEventListener: (_: string, cb: (e: MediaQueryListEvent) => void) => {
      handlers.add(cb)
    },
    removeEventListener: (_: string, cb: (e: MediaQueryListEvent) => void) => {
      handlers.delete(cb)
    },
    dispatchChange(next: boolean) {
      matches = next
      const event = { matches: next } as MediaQueryListEvent
      for (const h of handlers) h(event)
    },
  } as unknown as MediaQueryList & { dispatchChange: (next: boolean) => void }

  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => mql),
  )

  return mql
}

describe('media-query - 浏览器环境监听', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('watch 首次监听立即同步当前 matches 状态', () => {
    mockMatchMedia(true)
    const helper = createMediaQueryHelper()
    const spy = vi.fn()
    helper.watch('(prefers-color-scheme: dark)', spy)
    expect(spy).toHaveBeenCalledWith(true)
  })

  it('change 事件正确分发到所有监听者', () => {
    const mql = mockMatchMedia(false)
    const helper = createMediaQueryHelper()

    const a = vi.fn()
    const b = vi.fn()
    helper.watch('(max-width: 768px)', a)
    helper.watch('(max-width: 768px)', b)

    mql.dispatchChange(true)
    expect(a).toHaveBeenLastCalledWith(true)
    expect(b).toHaveBeenLastCalledWith(true)

    mql.dispatchChange(false)
    expect(a).toHaveBeenLastCalledWith(false)
    expect(b).toHaveBeenLastCalledWith(false)
  })

  it('同一 query 共享 MQL 实例与事件监听', () => {
    mockMatchMedia(true)
    const helper = createMediaQueryHelper()
    const a = vi.fn()
    const b = vi.fn()
    helper.watch('(dark)', a)
    helper.watch('(dark)', b)

    expect(helper.getCount('(dark)')).toBe(2)
    expect(helper.getMediaQueryList('(dark)')).toBeDefined()
    expect(helper.getMatches('(dark)')).toBe(true)
    expect(helper.getQueries()).toEqual(['(dark)'])
  })

  it('取消监听是幂等且安全的', () => {
    mockMatchMedia(true)
    const helper = createMediaQueryHelper()
    const a = vi.fn()
    const stop = helper.watch('(dark)', a)

    stop()
    stop() // 二次调用不应抛错
    expect(helper.getCount('(dark)')).toBe(0)
    expect(helper.getQueries()).toEqual([])
  })

  it('最后一个监听者移除后清理 entry 并 removeEventListener', () => {
    const mql = mockMatchMedia(true)
    const removeSpy = vi.spyOn(mql, 'removeEventListener')
    const helper = createMediaQueryHelper()
    const stop = helper.watch('(dark)', vi.fn())

    stop()
    expect(removeSpy).toHaveBeenCalled()
    expect(helper.getQueries()).toEqual([])
  })

  it('dispose 清空所有监听', () => {
    mockMatchMedia(true)
    const helper = createMediaQueryHelper()
    helper.watch('(a)', vi.fn())
    helper.watch('(b)', vi.fn())
    expect(helper.getQueries().length).toBe(2)

    helper.dispose()
    expect(helper.getQueries()).toEqual([])
    expect(helper.getCount('(a)')).toBe(0)

    // dispose 后仍可继续 watch
    const spy = vi.fn()
    helper.watch('(c)', spy)
    expect(spy).toHaveBeenCalled()
  })

  it('getMatches 对未注册 query 返回 false', () => {
    mockMatchMedia(true)
    const helper = createMediaQueryHelper()
    expect(helper.getMatches('(never)')).toBe(false)
  })

  it('getMediaQueryList 对未注册 query 返回 undefined', () => {
    mockMatchMedia(true)
    const helper = createMediaQueryHelper()
    expect(helper.getMediaQueryList('(never)')).toBeUndefined()
  })
})

describe('media-query - SSR 安全（无 window）', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('无 window 时 watch 仅回调 false 并返回空操作', () => {
    vi.stubGlobal('window', undefined)
    const helper = createMediaQueryHelper()

    const cb = vi.fn()
    const stop = helper.watch('(dark)', cb)

    expect(cb).toHaveBeenCalledWith(false)
    expect(() => stop()).not.toThrow()
    expect(helper.getQueries()).toEqual([])
  })
})
