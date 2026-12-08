// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'

import { detectMac } from './detect-mac.ts'

describe('detect-mac', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('SSR 环境（navigator 不存在）返回 false', () => {
    vi.stubGlobal('navigator', undefined)
    expect(detectMac()).toBe(false)
  })

  it('userAgentData.platform 含 Mac 前缀时返回 true', () => {
    vi.stubGlobal('navigator', { userAgentData: { platform: 'macOS' } })
    expect(detectMac()).toBe(true)
  })

  it('navigator.platform = "MacIntel" 时返回 true', () => {
    vi.stubGlobal('navigator', { platform: 'MacIntel' })
    expect(detectMac()).toBe(true)
  })

  it('userAgent 含 "Mac OS X" 时返回 true', () => {
    vi.stubGlobal('navigator', { userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15)' })
    expect(detectMac()).toBe(true)
  })

  it('Windows 环境 UA 返回 false', () => {
    vi.stubGlobal('navigator', { userAgent: 'Mozilla/5.0 (Windows NT 10.0)', platform: 'Win32' })
    expect(detectMac()).toBe(false)
  })

  it('userAgentData.platform 优先于 platform 判定', () => {
    vi.stubGlobal('navigator', {
      userAgentData: { platform: 'Android' },
      platform: 'MacIntel',
    })
    expect(detectMac()).toBe(false)
  })
})
