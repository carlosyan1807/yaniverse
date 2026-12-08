// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'

import { createStorageHelper } from './storage.ts'

describe('storage - 浏览器环境基础 CRUD', () => {
  afterEach(() => {
    createStorageHelper({ type: 'local' }).clear()
    createStorageHelper({ type: 'session' }).clear()
  })

  it('setItem / getItem 读写字符串', () => {
    const storage = createStorageHelper({ type: 'local' })
    storage.setItem('token', 'abc123')
    expect(storage.getItem('token')).toBe('abc123')
  })

  it('getItem 对不存在的 key 返回 null', () => {
    const storage = createStorageHelper({ type: 'local' })
    expect(storage.getItem('missing')).toBeNull()
  })

  it('removeItem 删除指定 key', () => {
    const storage = createStorageHelper({ type: 'local' })
    storage.setItem('theme', 'dark')
    storage.removeItem('theme')
    expect(storage.getItem('theme')).toBeNull()
  })

  it('clear 清空所有条目', () => {
    const storage = createStorageHelper({ type: 'local' })
    storage.setItem('a', '1')
    storage.setItem('b', '2')
    storage.clear()
    expect(storage.getItem('a')).toBeNull()
    expect(storage.getItem('b')).toBeNull()
    expect(storage.length).toBe(0)
  })

  it('keys 返回所有 key，length 反映条目数', () => {
    const storage = createStorageHelper({ type: 'local' })
    storage.setItem('theme', 'dark')
    storage.setItem('lang', 'zh-CN')
    expect(storage.keys().sort()).toEqual(['lang', 'theme'])
    expect(storage.length).toBe(2)
  })

  it('session 与 local 存储相互独立', () => {
    const local = createStorageHelper({ type: 'local' })
    const session = createStorageHelper({ type: 'session' })
    local.setItem('k', 'local-value')
    session.setItem('k', 'session-value')
    expect(local.getItem('k')).toBe('local-value')
    expect(session.getItem('k')).toBe('session-value')
  })
})

describe('storage - 同标签页事件通知', () => {
  afterEach(() => {
    createStorageHelper({ type: 'local' }).clear()
  })

  it('setItem 通过 watch 直接回调，携带 oldValue/newValue', () => {
    const storage = createStorageHelper({ type: 'local' })
    const cb = vi.fn()
    storage.watch('token', cb)

    storage.setItem('token', 'v1')
    expect(cb).toHaveBeenLastCalledWith(expect.objectContaining({ key: 'token', oldValue: null, newValue: 'v1' }))

    storage.setItem('token', 'v2')
    expect(cb).toHaveBeenLastCalledWith(expect.objectContaining({ key: 'token', oldValue: 'v1', newValue: 'v2' }))
  })

  it('removeItem 回调中 newValue 为 null', () => {
    const storage = createStorageHelper({ type: 'local' })
    storage.setItem('token', 'v1')
    const cb = vi.fn()
    storage.watch('token', cb)
    storage.removeItem('token')
    expect(cb).toHaveBeenLastCalledWith(expect.objectContaining({ key: 'token', oldValue: 'v1', newValue: null }))
  })

  it('clear 通知所有被 watch 的 key，newValue 均为 null', () => {
    const storage = createStorageHelper({ type: 'local' })
    storage.setItem('a', '1')
    storage.setItem('b', '2')
    const aCb = vi.fn()
    const bCb = vi.fn()
    storage.watch('a', aCb)
    storage.watch('b', bCb)

    storage.clear()
    expect(aCb).toHaveBeenLastCalledWith(expect.objectContaining({ key: 'a', newValue: null }))
    expect(bCb).toHaveBeenLastCalledWith(expect.objectContaining({ key: 'b', newValue: null }))
  })

  it('多个监听者均收到通知', () => {
    const storage = createStorageHelper({ type: 'local' })
    const a = vi.fn()
    const b = vi.fn()
    storage.watch('k', a)
    storage.watch('k', b)
    storage.setItem('k', 'x')
    expect(a).toHaveBeenCalledTimes(1)
    expect(b).toHaveBeenCalledTimes(1)
  })

  it('watchedKeys / listenerCount 读数正确', () => {
    const storage = createStorageHelper({ type: 'local' })
    const cb1 = vi.fn()
    const cb2 = vi.fn()
    storage.watch('a', cb1)
    storage.watch('b', cb2)
    storage.watch('a', vi.fn())

    expect(storage.watchedKeys().sort()).toEqual(['a', 'b'])
    expect(storage.listenerCount('a')).toBe(2)
    expect(storage.listenerCount('b')).toBe(1)
    expect(storage.listenerCount('none')).toBe(0)
  })

  it('取消监听后不再收到通知（幂等）', () => {
    const storage = createStorageHelper({ type: 'local' })
    const cb = vi.fn()
    const stop = storage.watch('k', cb)
    stop()
    stop()
    storage.setItem('k', 'y')
    expect(cb).not.toHaveBeenCalled()
  })

  it('dispose 清理所有监听', () => {
    const storage = createStorageHelper({ type: 'local' })
    const cb = vi.fn()
    storage.watch('k', cb)
    storage.dispose()
    storage.setItem('k', 'z')
    expect(cb).not.toHaveBeenCalled()
    expect(storage.watchedKeys()).toEqual([])
  })
})

describe('storage - 跨标签页原生 storage 事件', () => {
  afterEach(() => {
    createStorageHelper({ type: 'local' }).clear()
  })

  it('window 派发的 storage 事件触发对应 key 回调', () => {
    const storage = createStorageHelper({ type: 'local' })
    const cb = vi.fn()
    storage.watch('token', cb)

    const event = new StorageEvent('storage', {
      key: 'token',
      oldValue: 'old',
      newValue: 'new',
      storageArea: window.localStorage,
      url: location.href,
    })
    window.dispatchEvent(event)

    expect(cb).toHaveBeenCalledTimes(1)
    expect(cb).toHaveBeenCalledWith(expect.objectContaining({ key: 'token', oldValue: 'old', newValue: 'new' }))
  })

  it('storage 事件中非监听 key 不触发回调', () => {
    const storage = createStorageHelper({ type: 'local' })
    const cb = vi.fn()
    storage.watch('token', cb)

    window.dispatchEvent(
      new StorageEvent('storage', { key: 'other', oldValue: null, newValue: 'x', storageArea: window.localStorage }),
    )
    expect(cb).not.toHaveBeenCalled()
  })
})

describe('storage - SSR / 无 Storage fallback', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('无 window 时自动回退为内存 Map，行为一致', () => {
    vi.stubGlobal('window', undefined)
    const storage = createStorageHelper({ type: 'local' })
    storage.setItem('token', 'v1')
    expect(storage.getItem('token')).toBe('v1')
    expect(storage.keys()).toEqual(['token'])
    expect(storage.length).toBe(1)

    const cb = vi.fn()
    storage.watch('token', cb)
    storage.setItem('token', 'v2')
    expect(cb).toHaveBeenLastCalledWith(
      expect.objectContaining({ key: 'token', oldValue: 'v1', newValue: 'v2', storageArea: null }),
    )

    storage.removeItem('token')
    expect(storage.getItem('token')).toBeNull()
    expect(storage.length).toBe(0)
  })

  it('StorageEvent 不可用时构造等价对象并正常通知', () => {
    vi.stubGlobal('window', undefined)
    // 移除 StorageEvent 以模拟降级路径
    vi.stubGlobal('StorageEvent', undefined)
    const storage = createStorageHelper({ type: 'local' })
    storage.setItem('k', '1')
    const cb = vi.fn()
    storage.watch('k', cb)
    storage.setItem('k', '2')
    expect(cb).toHaveBeenCalledWith(
      expect.objectContaining({ type: 'storage', key: 'k', oldValue: '1', newValue: '2' }),
    )
  })
})
