import { describe, expect, it } from 'vitest'

import {
  AbortError,
  isDOMExceptionNamed,
  NotAllowedError,
  NotSupportedError,
  QuotaExceededError,
  TimeoutError,
} from './index.ts'

describe('Web 语义错误类 - 继承与 name', () => {
  it('均为 DOMException 子类，name 为对应标准名', () => {
    expect(new AbortError()).toBeInstanceOf(DOMException)
    expect(new AbortError().name).toBe('AbortError')
    expect(new TimeoutError().name).toBe('TimeoutError')
    expect(new NotAllowedError().name).toBe('NotAllowedError')
    expect(new NotSupportedError().name).toBe('NotSupportedError')
    expect(new QuotaExceededError().name).toBe('QuotaExceededError')
  })

  it('默认消息可被构造参数覆盖', () => {
    expect(new AbortError().message).toBe('操作已被中止。')
    expect(new AbortError('用户取消了上传').message).toBe('用户取消了上传')
    expect(new TimeoutError().message).toBe('操作已超时。')
    expect(new QuotaExceededError().message).toBe('存储配额已超出。')
  })

  it('可作为错误抛出，保留 stack 且 catch 处 instanceof 成立', () => {
    const error = new AbortError('boom')
    expect(error.stack).toBeTypeOf('string')

    try {
      throw error
    } catch (caught) {
      expect(caught).toBeInstanceOf(AbortError)
      expect(caught).toBeInstanceOf(DOMException)
    }
  })
})

describe('isDOMExceptionNamed', () => {
  it('本包错误类实例命中对应 name', () => {
    expect(isDOMExceptionNamed(new AbortError(), 'AbortError')).toBe(true)
    expect(isDOMExceptionNamed(new AbortError(), 'TimeoutError')).toBe(false)
  })

  it('平台原生 DOMException 亦命中（instanceof 本包类则不成立）', () => {
    const native = new DOMException('m', 'AbortError')
    expect(native).not.toBeInstanceOf(AbortError)
    expect(isDOMExceptionNamed(native, 'AbortError')).toBe(true)
  })

  it('非 DOMException 值一律 false（含同名普通 Error 与字符串）', () => {
    expect(isDOMExceptionNamed(new Error('AbortError'), 'AbortError')).toBe(false)
    expect(isDOMExceptionNamed('AbortError', 'AbortError')).toBe(false)
    expect(isDOMExceptionNamed(null, 'AbortError')).toBe(false)
    expect(isDOMExceptionNamed(undefined, 'AbortError')).toBe(false)
  })
})
