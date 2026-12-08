import { describe, expect, it } from 'vitest'

import { isEqual } from './is-equal.ts'

describe('isEqual', () => {
  it('原始值相等', () => {
    expect(isEqual(1, 1)).toBe(true)
    expect(isEqual('a', 'a')).toBe(true)
    expect(isEqual(NaN, NaN)).toBe(true)
    expect(isEqual(1, 2)).toBe(false)
  })

  it('数组深度相等', () => {
    expect(isEqual([1, [2, 3]], [1, [2, 3]])).toBe(true)
    expect(isEqual([1, 2], [1, 3])).toBe(false)
  })

  it('普通对象深度相等', () => {
    expect(isEqual({ a: 1, b: { c: 2 } }, { a: 1, b: { c: 2 } })).toBe(true)
    expect(isEqual({ a: 1 }, { a: 2 })).toBe(false)
  })

  it('Date/Map/Set 相等', () => {
    expect(isEqual(new Date(0), new Date(0))).toBe(true)
    expect(isEqual(new Map([['k', 1]]), new Map([['k', 1]]))).toBe(true)
    expect(isEqual(new Set([1, 2]), new Set([1, 2]))).toBe(true)
  })

  it('函数与 symbol 按引用', () => {
    const fn = () => {}
    expect(isEqual(fn, fn)).toBe(true)
    expect(isEqual(fn, () => {})).toBe(false)
  })

  it('跨类型直接不相等', () => {
    expect(isEqual([], {})).toBe(false)
    expect(isEqual(1, {})).toBe(false)
    expect(isEqual('a', [])).toBe(false)
    expect(isEqual(null, undefined)).toBe(false)
  })
})
