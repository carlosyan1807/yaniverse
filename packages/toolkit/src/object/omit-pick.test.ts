import { describe, expect, expectTypeOf, it } from 'vitest'

import { omit } from './omit.ts'
import { pick } from './pick.ts'

describe('omit', () => {
  it('剔除指定键', () => {
    expect(omit({ a: 1, b: 2, c: 3 }, ['b'])).toEqual({ a: 1, c: 3 })
  })

  it('返回新对象', () => {
    const src = { a: 1, b: 2 }
    const result = omit(src, ['b'])
    expect(result).not.toBe(src)
  })
})

describe('omit - symbol 键', () => {
  it('拷贝自身可枚举 symbol 键（与 Omit<T, K> 类型一致）', () => {
    const sym = Symbol('s')
    const src = { a: 1, [sym]: 2 }

    const result = omit(src, ['a'])

    expect(result).toEqual({ [sym]: 2 })
    expect(result[sym]).toBe(2)
    expectTypeOf(result).toEqualTypeOf<Omit<typeof src, 'a'>>()
  })

  it('不拷贝不可枚举属性', () => {
    const src = { a: 1 }
    Object.defineProperty(src, 'hidden', { value: 2, enumerable: false })

    expect(Reflect.ownKeys(omit(src, []))).toEqual(['a'])
  })
})

describe('pick', () => {
  it('挑选指定键', () => {
    expect(pick({ a: 1, b: 2, c: 3 }, ['a', 'c'])).toEqual({ a: 1, c: 3 })
  })

  it('忽略不存在的键', () => {
    expect(pick({ a: 1 }, ['a', 'z' as 'a'])).toEqual({ a: 1 })
  })

  it('可直接挑选 symbol 键（与 omit 行为对齐）', () => {
    const sym = Symbol('s')
    const src = { a: 1, [sym]: 2 }

    expect(pick(src, [sym])).toEqual({ [sym]: 2 })
  })
})
