import { describe, expect, it } from 'vitest'

import { isPlainObject } from './is-plain-object.ts'

describe('isPlainObject - 真值', () => {
  it('对象字面量 / new Object / Object.create(null)', () => {
    expect(isPlainObject({})).toBe(true)
    expect(isPlainObject({ a: 1 })).toBe(true)
    expect(isPlainObject(new Object())).toBe(true)
    expect(isPlainObject(Object.create(null))).toBe(true)
  })
})

describe('isPlainObject - 假值', () => {
  it('null / undefined / 原始值', () => {
    expect(isPlainObject(null)).toBe(false)
    expect(isPlainObject(undefined)).toBe(false)
    expect(isPlainObject('str')).toBe(false)
    expect(isPlainObject(42)).toBe(false)
    expect(isPlainObject(true)).toBe(false)
  })

  it('函数（typeof function 非 object）', () => {
    expect(isPlainObject(() => {})).toBe(false)
  })

  it('数组与内置对象实例', () => {
    expect(isPlainObject([])).toBe(false)
    expect(isPlainObject(new Date())).toBe(false)
    expect(isPlainObject(new Map())).toBe(false)
    expect(isPlainObject(/re/)).toBe(false)
  })

  it('类实例（原型非 Object.prototype 直连）', () => {
    class Foo {}
    expect(isPlainObject(new Foo())).toBe(false)
  })

  it('带 Symbol.toStringTag / Symbol.iterator 的伪装对象被排除', () => {
    expect(isPlainObject({ [Symbol.toStringTag]: 'X' })).toBe(false)
    expect(isPlainObject({ [Symbol.iterator]: () => {} })).toBe(false)
  })
})
