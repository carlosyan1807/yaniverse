// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { getAllCookies, getCookie, hasCookie, removeCookie, setCookie } from './cookie.ts'

/** 清空 jsdom 当前 document.cookie 下的所有条目 */
function clearAllCookies() {
  const all = document.cookie
  if (!all) return
  for (const pair of all.split(';')) {
    const name = pair.split('=')[0]?.trim()
    if (name) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT`
    }
  }
}

/**
 * 拦截 document.cookie 的 set，捕获原始序列化字符串（含属性）以便断言。
 * 注意：捕获期间写入不会真正进入 cookie 存储，仅用于检查选项序列化结果。
 */
function interceptCookieSet() {
  // jsdom 将 `document.cookie` 定义在 Document.prototype 上，实例无 own descriptor
  const originalDesc = Object.getOwnPropertyDescriptor(Document.prototype, 'cookie')!
  let lastSet = ''
  Object.defineProperty(document, 'cookie', {
    configurable: true,
    get: () => originalDesc.get!.call(document),
    set: (v: string) => {
      lastSet = v
    },
  })
  return {
    get last() {
      return lastSet
    },
    restore() {
      // 删除实例上的覆盖属性，恢复为原型链默认行为
      delete (document as unknown as Record<string, unknown>).cookie
    },
  }
}

describe('cookie - 浏览器环境基础读写', () => {
  beforeEach(() => {
    clearAllCookies()
  })

  it('setCookie 之后 getCookie 能正确读取', () => {
    setCookie('token', 'abc123')
    expect(getCookie('token')).toBe('abc123')
  })

  it('getAllCookies 返回所有键值对', () => {
    setCookie('a', '1')
    setCookie('b', '2')
    expect(getAllCookies()).toEqual({ a: '1', b: '2' })
  })

  it('getCookie 对不存在的 key 返回 undefined', () => {
    expect(getCookie('nonexistent')).toBeUndefined()
  })

  it('hasCookie 判断存在性', () => {
    expect(hasCookie('token')).toBe(false)
    setCookie('token', 'x')
    expect(hasCookie('token')).toBe(true)
  })

  it('removeCookie 能删除无属性 Cookie', () => {
    setCookie('token', 'x')
    expect(getCookie('token')).toBe('x')
    removeCookie('token')
    expect(getCookie('token')).toBeUndefined()
    expect(hasCookie('token')).toBe(false)
  })
})

describe('cookie - 选项序列化', () => {
  it('完整属性进入 document.cookie 序列化字符串', () => {
    const cap = interceptCookieSet()
    try {
      setCookie('session', 'xyz', {
        maxAge: 3600,
        domain: 'example.com',
        path: '/',
        secure: true,
        sameSite: 'lax',
      })
      expect(cap.last).toContain('session=xyz')
      expect(cap.last).toContain('Max-Age=3600')
      expect(cap.last).toContain('Domain=example.com')
      expect(cap.last).toContain('Path=/')
      expect(cap.last).toContain('Secure')
      expect(cap.last).toContain('SameSite=Lax')
    } finally {
      cap.restore()
    }
  })

  it('expires 传天数自动转换为 Date 并生成 Expires', () => {
    const cap = interceptCookieSet()
    try {
      setCookie('t', 'v', { expires: 7 })
      expect(cap.last).toContain('t=v')
      expect(cap.last).toMatch(/Expires=/)
    } finally {
      cap.restore()
    }
  })

  it('expires 传 Date 直接使用', () => {
    const cap = interceptCookieSet()
    try {
      setCookie('t', 'v', { expires: new Date('2025-12-31T00:00:00Z') })
      expect(cap.last).toMatch(/Expires=/)
    } finally {
      cap.restore()
    }
  })

  it('removeCookie 带 path/domain 时序列化对应属性与过期时间', () => {
    const cap = interceptCookieSet()
    try {
      removeCookie('token', { path: '/', domain: 'example.com' })
      expect(cap.last).toContain('token=')
      expect(cap.last).toMatch(/Expires=Thu, 01 Jan 1970/)
      expect(cap.last).toContain('Path=/')
      expect(cap.last).toContain('Domain=example.com')
    } finally {
      cap.restore()
    }
  })
})

describe('cookie - SSR 安全（无 document）', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('无 document 时各函数安全降级且不抛错', () => {
    vi.stubGlobal('document', undefined)
    expect(getCookie('token')).toBeUndefined()
    expect(getAllCookies()).toEqual({})
    expect(hasCookie('token')).toBe(false)
    expect(() => setCookie('token', 'x')).not.toThrow()
    expect(() => removeCookie('token')).not.toThrow()
  })
})
