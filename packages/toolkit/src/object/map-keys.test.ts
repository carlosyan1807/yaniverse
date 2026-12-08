import { describe, expect, expectTypeOf, it } from 'vitest'

import { mapKeys } from './map-keys.ts'

describe('mapKeys - 键变换', () => {
  it('按变换函数重命名键，值原样保留', () => {
    expect(mapKeys({ a: 1, b: 2 }, (key) => key.toUpperCase())).toEqual({ A: 1, B: 2 })
  })

  it('变换函数收到 (key, value)', () => {
    const seen: Array<[string, number]> = []
    mapKeys({ a: 1, b: 2 }, (key, value) => {
      seen.push([key, value])
      return `${key}${value}`
    })

    expect(seen).toEqual([
      ['a', 1],
      ['b', 2],
    ])
  })

  it('返回新对象且不修改源对象', () => {
    const src = { a: 1 }
    const result = mapKeys(src, (key) => `x_${key}`)

    expect(result).not.toBe(src)
    expect(result).toEqual({ x_a: 1 })
    expect(src).toEqual({ a: 1 })
  })

  it('变换产生重复键时后者覆盖前者', () => {
    expect(mapKeys({ a: 1, b: 2 }, () => 'same')).toEqual({ same: 2 })
  })

  it('空对象返回空对象', () => {
    expect(mapKeys({}, () => 'x')).toEqual({})
  })
})

describe('mapKeys - 类型精确化', () => {
  it('回调只收字符串键，返回值只声明字符串键', () => {
    const sym = Symbol('s')
    const obj = { a: 1, [sym]: 2 }
    mapKeys(obj, (key) => {
      expectTypeOf(key).toEqualTypeOf<'a'>()
      return key
    })
    expectTypeOf(mapKeys(obj, (key) => key)).toEqualTypeOf<Record<string, number>>()
  })
})
