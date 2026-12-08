import { describe, expect, expectTypeOf, it } from 'vitest'

import { keys } from './keys.ts'

describe('keys - 运行时与原生一致', () => {
  it('返回与 Object.keys 相同的键集合', () => {
    const obj = { a: 1, b: 2, c: 3 }
    expect(keys(obj)).toEqual(Object.keys(obj))
  })

  it('仅枚举自有可枚举字符串键：symbol 与不可枚举属性不入选', () => {
    const sym = Symbol('s')
    const obj: Record<PropertyKey, unknown> = { a: 1, [sym]: 2 }
    Object.defineProperty(obj, 'hidden', { value: 3, enumerable: false })

    expect(keys(obj)).toEqual(['a'])
  })

  it('原型链属性不入选', () => {
    const proto = { inherited: 1 }
    const obj = Object.create(proto) as { own: number }
    obj.own = 2

    expect(keys(obj)).toEqual(['own'])
  })

  it('空对象返回空数组', () => {
    expect(keys({})).toEqual([])
  })

  it('值为 undefined 的键仍入选（键存在即枚举）', () => {
    expect(keys({ a: undefined })).toEqual(['a'])
  })
})

describe('keys - 类型精确化', () => {
  it('返回字符串键的并集，可直接用于索引', () => {
    const obj = { a: 1, b: 'x' } as const
    expectTypeOf(keys(obj)).toEqualTypeOf<Array<'a' | 'b'>>()
  })

  it('symbol 键不进入类型（与运行时一致）', () => {
    const sym = Symbol('s')
    const obj = { a: 1, [sym]: 2 }
    expectTypeOf(keys(obj)).toEqualTypeOf<Array<'a'>>()
  })
})
