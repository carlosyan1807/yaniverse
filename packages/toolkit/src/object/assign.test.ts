import { describe, expect, it } from 'vitest'

import { assign } from './assign.ts'

describe('assign', () => {
  it('浅合并返回新对象，不修改入参', () => {
    const target = { a: 1 }
    const source = { b: 2 }
    const result = assign(target, source)
    expect(result).toEqual({ a: 1, b: 2 })
    expect(result).not.toBe(target)
    expect(target).toEqual({ a: 1 })
  })

  it('源覆盖目标的同名键', () => {
    expect(assign({ a: 1 }, { a: 2 })).toEqual({ a: 2 })
  })

  it('undefined 与 null 直接写入', () => {
    expect(assign({ a: 1 }, { a: undefined, b: null })).toEqual({ a: undefined, b: null })
  })
})
