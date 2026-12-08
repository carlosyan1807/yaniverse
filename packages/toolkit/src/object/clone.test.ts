import { describe, expect, it } from 'vitest'

import { clone } from './clone.ts'
import { cloneDeep } from './clone-deep.ts'

describe('clone', () => {
  it('浅拷贝对象，嵌套仍是引用', () => {
    const src = { a: 1, nested: { b: 2 } }
    const copy = clone(src)
    expect(copy).toEqual(src)
    expect(copy).not.toBe(src)
    expect(copy.nested).toBe(src.nested)
  })

  it('浅拷贝数组', () => {
    const src = [1, { a: 2 }]
    const copy = clone(src)
    expect(copy).toEqual(src)
    expect(copy).not.toBe(src)
    expect(copy[1]).toBe(src[1])
  })

  it('原始值直接返回', () => {
    expect(clone(1)).toBe(1)
    expect(clone('x')).toBe('x')
  })

  it('Date/Map/Set/类实例直接返回引用', () => {
    const date = new Date(0)
    expect(clone(date)).toBe(date)

    const map = new Map([['k', 1]])
    expect(clone(map)).toBe(map)

    const set = new Set([1, 2])
    expect(clone(set)).toBe(set)

    class Foo {
      v = 1
    }
    const foo = new Foo()
    expect(clone(foo)).toBe(foo)
  })

  it('null 直接返回', () => {
    expect(clone(null)).toBe(null)
  })
})

describe('cloneDeep', () => {
  it('深拷贝对象，嵌套为新引用', () => {
    const src = { a: 1, nested: { b: 2 }, list: [1, 2] }
    const copy = cloneDeep(src)
    expect(copy).toEqual(src)
    expect(copy.nested).not.toBe(src.nested)
    expect(copy.list).not.toBe(src.list)
  })

  it('深拷贝 Date/Map/Set', () => {
    const src = { d: new Date(0), m: new Map([['k', 1]]), s: new Set([1, 2]) }
    const copy = cloneDeep(src)
    expect(copy.d).not.toBe(src.d)
    expect(copy.d.getTime()).toBe(0)
    expect(copy.m).not.toBe(src.m)
    expect(copy.s).not.toBe(src.s)
  })

  it('类实例浅拷贝引用', () => {
    class Foo {
      v = 1
    }
    const src = new Foo()
    const copy = cloneDeep(src)
    expect(copy).toBe(src)
  })
})
