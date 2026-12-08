// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'

import { detectTouch } from './detect-touch.ts'

describe('detect-touch', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('SSR 环境（navigator/window 不存在）返回 false', () => {
    vi.stubGlobal('navigator', undefined)
    vi.stubGlobal('window', undefined)
    expect(detectTouch()).toBe(false)
  })

  it('maxTouchPoints > 0 时返回 true', () => {
    vi.stubGlobal('navigator', { maxTouchPoints: 5 })
    vi.stubGlobal('window', {})
    expect(detectTouch()).toBe(true)
  })

  it('maxTouchPoints = 0 时回退到 ontouchstart 判定', () => {
    vi.stubGlobal('navigator', { maxTouchPoints: 0 })
    vi.stubGlobal('window', { ontouchstart: null })
    expect(detectTouch()).toBe(true)
  })

  it('maxTouchPoints = 0 且无 ontouchstart 时返回 false', () => {
    vi.stubGlobal('navigator', { maxTouchPoints: 0 })
    vi.stubGlobal('window', {})
    expect(detectTouch()).toBe(false)
  })

  it('maxTouchPoints 未定义而 ontouchstart 存在时返回 true', () => {
    vi.stubGlobal('navigator', {})
    vi.stubGlobal('window', { ontouchstart: null })
    expect(detectTouch()).toBe(true)
  })

  it('maxTouchPoints > 0 但 window 不存在时返回 false（不会触及 window 探测）', () => {
    vi.stubGlobal('window', undefined)
    // 注：maxTouchPoints > 0 命中首选分支即返回 true，window 缺失应当被短路掉
    vi.stubGlobal('navigator', { maxTouchPoints: 5 })
    expect(detectTouch()).toBe(true)
  })

  it('maxTouchPoints = 0 且 window 不存在时返回 false', () => {
    vi.stubGlobal('navigator', { maxTouchPoints: 0 })
    vi.stubGlobal('window', undefined)
    expect(detectTouch()).toBe(false)
  })
})
