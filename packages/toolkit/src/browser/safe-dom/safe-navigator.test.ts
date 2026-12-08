// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'

import { getNavigator } from './safe-navigator.ts'

describe('safe-navigator - getNavigator', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('浏览器环境返回 navigator 子集', () => {
    vi.stubGlobal('navigator', { userAgent: 'Mozilla/5.0', platform: 'MacIntel' })

    const nav = getNavigator()
    expect(nav).toBeDefined()
    expect(nav?.userAgent).toBe('Mozilla/5.0')
    expect(nav?.platform).toBe('MacIntel')
  })

  it('navigator 不存在时返回 undefined', () => {
    vi.stubGlobal('navigator', undefined)
    expect(getNavigator()).toBeUndefined()
  })

  it('typeof navigator === "undefined" 时返回 undefined', () => {
    // 删除让 typeof 返回 'undefined'，区别于 stub 为 undefined
    const original = globalThis.navigator
    delete (globalThis as unknown as { navigator?: unknown }).navigator
    try {
      expect(getNavigator()).toBeUndefined()
    } finally {
      ;(globalThis as unknown as { navigator?: unknown }).navigator = original
    }
  })

  it('返回类型仅暴露 SafeNavigator 声明的字段', () => {
    vi.stubGlobal('navigator', { userAgent: 'x', vendor: 'Google Inc.' })

    const nav = getNavigator()
    expect(nav?.userAgent).toBe('x')
    // vendor 不在 SafeNavigator 声明中，运行时仍存在但 TS 层面访问不到
    expect((nav as unknown as Record<string, unknown>).vendor).toBe('Google Inc.')
  })
})
