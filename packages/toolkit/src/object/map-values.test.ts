import { describe, expect, expectTypeOf, it } from 'vitest'

import { mapValues } from './map-values.ts'

describe('mapValues - 值变换', () => {
  it('按变换函数生成新值，键保留', () => {
    expect(mapValues({ a: 1, b: 2 }, (value) => value * 10)).toEqual({ a: 10, b: 20 })
  })

  it('变换函数收到 (value, key)', () => {
    const seen: Array<[number, string]> = []
    mapValues({ a: 1, b: 2 }, (value, key) => {
      seen.push([value, key])
      return value
    })

    expect(seen).toEqual([
      [1, 'a'],
      [2, 'b'],
    ])
  })

  it('允许变换为不同类型', () => {
    expect(mapValues({ a: 1, b: 2 }, (value) => `v${value}`)).toEqual({ a: 'v1', b: 'v2' })
  })

  it('返回新对象且不修改源对象', () => {
    const src = { a: 1 }
    const result = mapValues(src, (value) => value + 1)

    expect(result).not.toBe(src)
    expect(result).toEqual({ a: 2 })
    expect(src).toEqual({ a: 1 })
  })

  it('空对象返回空对象', () => {
    expect(mapValues({}, () => 0)).toEqual({})
  })
})

describe('mapValues - 类型精确化', () => {
  it('返回类型只声明字符串键（symbol 键运行时会丢）', () => {
    const sym = Symbol('s')
    const obj = { a: 1, [sym]: 2 }
    expectTypeOf(mapValues(obj, (value) => value * 10)).toEqualTypeOf<Record<'a', number>>()
  })
})
