import { describe, expectTypeOf, it } from 'vitest'

import type { DeepPartial, DeepReadonly, KeysOfType, Mutable, Simplify, StringRecord } from './object.ts'

describe('object 类型工具', () => {
  it('DeepPartial 递归可选', () => {
    type Src = { a: number; b: { c: string } }
    expectTypeOf<DeepPartial<Src>>().toEqualTypeOf<{ a?: number; b?: { c?: string } }>()
  })

  it('DeepPartial 保留函数属性', () => {
    type Src = { handler?: (name: string) => number }
    expectTypeOf<DeepPartial<Src>>().toEqualTypeOf<{ handler?: (name: string) => number }>()
  })

  it('DeepReadonly 递归只读', () => {
    type Src = { a: number; b: { c: string } }
    expectTypeOf<DeepReadonly<Src>>().toMatchTypeOf<{ readonly a: number; readonly b: { readonly c: string } }>()
  })

  it('Mutable 移除 readonly', () => {
    type Src = { readonly a: number }
    expectTypeOf<Mutable<Src>>().toEqualTypeOf<{ a: number }>()
  })

  it('KeysOfType 按值类型挑键', () => {
    type Src = { a: number; b: string; c: number }
    expectTypeOf<KeysOfType<Src, number>>().toEqualTypeOf<'a' | 'c'>()
  })

  it('StringRecord 等价于 Record<string, V>', () => {
    expectTypeOf<StringRecord<number>>().toEqualTypeOf<Record<string, number>>()
  })

  it('Simplify 展平交叉类型', () => {
    type A = { a: number }
    type B = { b: string }
    expectTypeOf<Simplify<A & B>>().toEqualTypeOf<{ a: number; b: string }>()
  })

  it('Simplify 保留可选与 readonly 修饰', () => {
    type Src = { a?: number; readonly b: string }
    expectTypeOf<Simplify<Src>>().toEqualTypeOf<{ a?: number; readonly b: string }>()
  })
})
