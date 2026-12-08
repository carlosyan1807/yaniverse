import { describe, expect, it } from 'vitest'

import { isShallowEqual } from './is-shallow-equal.ts'

describe('isShallowEqual', () => {
  it('空对象相等', () => {
    expect(isShallowEqual({}, {})).toBe(true)
  })

  it('全原始值字段相等返回 true', () => {
    expect(isShallowEqual({ a: 1, b: 'x', c: true }, { a: 1, b: 'x', c: true })).toBe(true)
  })

  it('任一字段不等返回 false', () => {
    expect(isShallowEqual({ a: 1, b: 'x' }, { a: 1, b: 'y' })).toBe(false)
    expect(isShallowEqual({ a: 1 }, { a: 2 })).toBe(false)
  })

  it('键数不同返回 false', () => {
    expect(isShallowEqual({ a: 1 }, { a: 1, b: 2 })).toBe(false)
    expect(isShallowEqual({ a: 1, b: 2 }, { a: 1 })).toBe(false)
  })

  it('用 Object.is 处理 NaN 与 0/-0', () => {
    expect(isShallowEqual({ a: NaN }, { a: NaN })).toBe(true)
    expect(isShallowEqual({ a: 0 }, { a: -0 })).toBe(false)
  })

  it('null 与 undefined 字段区分', () => {
    expect(isShallowEqual({ a: null }, { a: undefined })).toBe(false)
    expect(isShallowEqual({ a: null }, { a: null })).toBe(true)
  })

  it('嵌套对象按引用比较', () => {
    const nested = [1]
    expect(isShallowEqual({ a: nested }, { a: nested })).toBe(true)
    expect(isShallowEqual({ a: [1] }, { a: [1] })).toBe(false)
    expect(isShallowEqual({ a: { x: 1 } }, { a: { x: 1 } })).toBe(false)
  })

  it('键顺序不同但键集相同仍相等', () => {
    expect(isShallowEqual({ a: 1, b: 2 }, { b: 2, a: 1 })).toBe(true)
  })
})
