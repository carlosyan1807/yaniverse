import { describe, expect, expectTypeOf, it } from 'vitest'

import { entries } from './entries.ts'

describe('entries - 运行时与原生一致', () => {
  it('返回与 Object.entries 相同的键值对', () => {
    const obj = { a: 1, b: 'x' }
    expect(entries(obj)).toEqual(Object.entries(obj))
  })

  it('symbol 与不可枚举属性不入选', () => {
    const sym = Symbol('s')
    const obj: Record<PropertyKey, unknown> = { a: 1, [sym]: 2 }
    Object.defineProperty(obj, 'hidden', { value: 3, enumerable: false })

    expect(entries(obj)).toEqual([['a', 1]])
  })

  it('undefined 值以 [key, undefined] 形式保留', () => {
    expect(entries({ a: undefined })).toEqual([['a', undefined]])
  })

  it('空对象返回空数组', () => {
    expect(entries({})).toEqual([])
  })
})

describe('entries - 类型精确化', () => {
  it('返回逐键配对的元组联合', () => {
    const obj = { a: 1, b: 'x' } as const
    expectTypeOf(entries(obj)).toEqualTypeOf<Array<['a', 1] | ['b', 'x']>>()
  })

  it('解构后键值保持关联（判别式可直接收窄值类型）', () => {
    const obj = { a: 1, b: 'x' } as const
    for (const [key, value] of entries(obj)) {
      if (key === 'b') {
        expectTypeOf(value).toEqualTypeOf<'x'>()
        expect(value).toBe('x')
      } else {
        expectTypeOf(value).toEqualTypeOf<1>()
        expect(value).toBe(1)
      }
    }
  })

  it('symbol 键不进入类型（与运行时一致）', () => {
    const sym = Symbol('s')
    const obj = { a: 1, [sym]: 2 }

    // 若类型里混入 symbol 键，这里的 'a' 赋值会失败
    for (const [key] of entries(obj)) {
      expectTypeOf(key).toEqualTypeOf<'a'>()
      expect(key).toBe('a')
    }
  })

  it('可选键不会把 undefined 混进元素类型（仍可 for..of 迭代）', () => {
    const obj: { a?: string; b: number } = { b: 1 }
    const pairs = entries(obj)

    expectTypeOf(pairs).toEqualTypeOf<Array<['a', string | undefined] | ['b', number]>>()
    expect(pairs).toEqual([['b', 1]])
  })
})
