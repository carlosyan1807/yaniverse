import { describe, expect, it } from 'vitest'

import { isEmpty } from './is-empty.ts'

describe('isEmpty - 空值族', () => {
  it('null / undefined 视为空', () => {
    expect(isEmpty(null)).toBe(true)
    expect(isEmpty(undefined)).toBe(true)
  })

  it('布尔值无论真假都视为空', () => {
    expect(isEmpty(false)).toBe(true)
    expect(isEmpty(true)).toBe(true)
  })

  it('数字：仅 0 视为空，NaN 不是有效数字', () => {
    expect(isEmpty(0)).toBe(true)
    expect(isEmpty(1)).toBe(false)
    expect(isEmpty(Number.NaN)).toBe(false)
  })

  it('字符串与数组：长度为 0 视为空', () => {
    expect(isEmpty('')).toBe(true)
    expect(isEmpty('a')).toBe(false)
    expect(isEmpty([])).toBe(true)
    expect(isEmpty([1])).toBe(false)
  })
})

describe('isEmpty - 对象与集合', () => {
  it('普通对象：无可枚举键视为空', () => {
    expect(isEmpty({})).toBe(true)
    expect(isEmpty({ a: 1 })).toBe(false)
  })

  it('普通对象带 length/size 键但非空时仍不为空（普通对象分支优先）', () => {
    expect(isEmpty({ length: 0 })).toBe(false)
    expect(isEmpty({ size: 0 })).toBe(false)
  })

  it('Date：无效日期视为空', () => {
    expect(isEmpty(new Date('invalid'))).toBe(true)
    expect(isEmpty(new Date())).toBe(false)
  })

  it('Set / Map：size 为 0 视为空', () => {
    expect(isEmpty(new Set())).toBe(true)
    expect(isEmpty(new Set([1]))).toBe(false)
    expect(isEmpty(new Map())).toBe(true)
    expect(isEmpty(new Map([['k', 1]]))).toBe(false)
  })

  it('类数组 / 类集合实例（非普通对象）：length / size 为 0 视为空', () => {
    class EmptyList {
      length = 0
    }
    class EmptyBag {
      size = 0
    }
    expect(isEmpty(new EmptyList())).toBe(true)
    expect(isEmpty(new EmptyBag())).toBe(true)
  })

  it('函数与 Symbol 永不为空', () => {
    expect(isEmpty(() => {})).toBe(false)
    expect(isEmpty(Symbol('s'))).toBe(false)
  })
})
