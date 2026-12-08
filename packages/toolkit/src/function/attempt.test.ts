import { describe, expect, it } from 'vitest'

import { attempt } from './attempt.ts'

describe('attempt - 同步', () => {
  it('成功返回 [undefined, value]', () => {
    const [error, result] = attempt(() => 42)
    expect(error).toBeUndefined()
    expect(result).toBe(42)
  })

  it('抛错返回 [error, undefined]，不向外抛', () => {
    const boom = new Error('boom')
    // 显式返回类型：never 可赋给任意类型，无标注会被 Promise 重载吸收
    const [error, result] = attempt((): number => {
      throw boom
    })
    expect(error).toBe(boom)
    expect(result).toBeUndefined()
  })

  it('抛出非 Error 值同样以元组返回', () => {
    const [error, result] = attempt((): number => {
      throw 'string-error'
    })
    expect(error).toBe('string-error')
    expect(result).toBeUndefined()
  })
})

describe('attempt - 异步', () => {
  it('resolve 返回 Promise<[undefined, value]>', async () => {
    const [error, result] = await attempt(async () => 'ok')
    expect(error).toBeUndefined()
    expect(result).toBe('ok')
  })

  it('reject 返回 Promise<[error, undefined]>', async () => {
    const boom = new Error('async boom')
    const [error, result] = await attempt(async () => {
      throw boom
    })
    expect(error).toBe(boom)
    expect(result).toBeUndefined()
  })
})
