import { describe, expect, expectTypeOf, it } from 'vitest'

import { values } from './values.ts'

describe('values - 运行时与原生一致', () => {
  it('返回与 Object.values 相同的值集合', () => {
    const obj = { a: 1, b: 'x', c: true }
    expect(values(obj)).toEqual(Object.values(obj))
  })

  it('symbol 与不可枚举属性不入选', () => {
    const sym = Symbol('s')
    const obj: Record<PropertyKey, unknown> = { a: 1, [sym]: 2 }
    Object.defineProperty(obj, 'hidden', { value: 3, enumerable: false })

    expect(values(obj)).toEqual([1])
  })

  it('undefined 值原样保留（不跳过）', () => {
    expect(values({ a: undefined, b: 1 })).toEqual([undefined, 1])
  })

  it('空对象返回空数组', () => {
    expect(values({})).toEqual([])
  })
})

describe('values - 类型精确化', () => {
  it('返回字符串键对应值的并集', () => {
    const obj = { a: 1, b: 2 } as const
    expectTypeOf(values(obj)).toEqualTypeOf<Array<1 | 2>>()
  })

  it('symbol 键的值不进入类型（与运行时一致）', () => {
    const sym = Symbol('s')
    const obj = { a: 1, [sym]: 2 } as const
    expectTypeOf(values(obj)).toEqualTypeOf<Array<1>>()
  })
})
