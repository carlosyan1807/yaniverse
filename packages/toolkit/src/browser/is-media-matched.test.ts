import { afterEach, describe, expect, it, vi } from 'vitest'

import { isMediaMatched } from './is-media-matched.ts'

describe('is-media-matched - 一次性读取', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('无 window 时安全返回 false', () => {
    expect(typeof globalThis.window).toBe('undefined')
    expect(isMediaMatched('(prefers-reduced-motion: reduce)')).toBe(false)
  })

  it('window 无 matchMedia 时安全返回 false', () => {
    vi.stubGlobal('window', {})
    expect(isMediaMatched('(prefers-reduced-motion: reduce)')).toBe(false)
  })

  it('透传 matchMedia 的 matches（true/false 各一）', () => {
    vi.stubGlobal('window', { matchMedia: () => ({ matches: true }) })
    expect(isMediaMatched('(prefers-reduced-motion: reduce)')).toBe(true)
    vi.stubGlobal('window', { matchMedia: () => ({ matches: false }) })
    expect(isMediaMatched('(prefers-reduced-motion: reduce)')).toBe(false)
  })

  it('query 原样透传给 matchMedia', () => {
    const spy = vi.fn(() => ({ matches: false }))
    vi.stubGlobal('window', { matchMedia: spy })
    isMediaMatched('(max-width: 768px)')
    expect(spy).toHaveBeenCalledWith('(max-width: 768px)')
  })
})
