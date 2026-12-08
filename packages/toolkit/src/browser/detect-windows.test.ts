// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'

import { detectWindows } from './detect-windows.ts'

describe('detect-windows', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('SSR 环境（navigator 不存在）返回 false', () => {
    vi.stubGlobal('navigator', undefined)
    expect(detectWindows()).toBe(false)
  })

  it('userAgentData.platform = "Windows" 时返回 true', () => {
    vi.stubGlobal('navigator', { userAgentData: { platform: 'Windows' } })
    expect(detectWindows()).toBe(true)
  })

  it('navigator.platform = "Win32" 时返回 true', () => {
    vi.stubGlobal('navigator', { platform: 'Win32' })
    expect(detectWindows()).toBe(true)
  })

  it('userAgent 含 "Windows NT" 时返回 true', () => {
    vi.stubGlobal('navigator', { userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' })
    expect(detectWindows()).toBe(true)
  })

  it('macOS 环境 UA 返回 false', () => {
    vi.stubGlobal('navigator', { userAgent: 'Mozilla/5.0 (Macintosh)', platform: 'MacIntel' })
    expect(detectWindows()).toBe(false)
  })

  it('userAgentData.platform 优先于 platform 判定', () => {
    vi.stubGlobal('navigator', {
      userAgentData: { platform: 'macOS' },
      platform: 'Win32',
    })
    expect(detectWindows()).toBe(false)
  })
})
