import { describe, expect, it } from 'vitest'

import { runIfFn } from './run-if-fn.ts'

describe('runIfFn - 值与函数分派', () => {
  it('非函数值原样返回（含 null / undefined）', () => {
    expect(runIfFn('hello')).toBe('hello')
    expect(runIfFn(42)).toBe(42)
    expect(runIfFn(null)).toBe(null)
    expect(runIfFn(undefined)).toBeUndefined()
  })

  it('函数被调用并透传后续参数', () => {
    expect(runIfFn((x: number, y: number) => x + y, 1, 2)).toBe(3)
  })

  it('无参函数直接调用', () => {
    expect(runIfFn(() => 'lazy')).toBe('lazy')
  })

  it('惰性求值：函数体仅在 runIfFn 调用时执行一次', () => {
    let calls = 0
    const producer = () => {
      calls++
      return { a: 1 }
    }

    expect(calls).toBe(0)
    expect(runIfFn(producer)).toEqual({ a: 1 })
    expect(calls).toBe(1)
  })
})
