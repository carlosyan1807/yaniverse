// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'

import { getWindow } from './safe-window.ts'

describe('safe-window - getWindow', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('浏览器环境返回 window 子集', () => {
    // jsdom 默认提供 window
    const win = getWindow()
    expect(win).toBeDefined()
  })

  it('window 不存在时返回 undefined', () => {
    vi.stubGlobal('window', undefined)
    expect(getWindow()).toBeUndefined()
  })

  it('typeof window === "undefined" 时返回 undefined', () => {
    const original = globalThis.window
    delete (globalThis as unknown as { window?: unknown }).window
    try {
      expect(getWindow()).toBeUndefined()
    } finally {
      ;(globalThis as unknown as { window?: unknown }).window = original
    }
  })

  it('ontouchstart 存在时可被捕获', () => {
    vi.stubGlobal('window', { ontouchstart: null })
    const win = getWindow()
    expect(win).toBeDefined()
    expect('ontouchstart' in win!).toBe(true)
  })
})
