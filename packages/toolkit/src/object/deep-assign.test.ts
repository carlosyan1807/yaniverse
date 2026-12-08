import { describe, expect, it } from 'vitest'

import { deepAssign } from './deep-assign.ts'

describe('deepAssign', () => {
  it('递归合并普通对象，返回新对象', () => {
    const target = { a: { x: 1 } }
    const source = { a: { y: 2 } }
    const result = deepAssign(target, source)
    expect(result).toEqual({ a: { x: 1, y: 2 } })
    expect(result).not.toBe(target)
    expect(target).toEqual({ a: { x: 1 } })
  })

  it('数组整体替换而非递归', () => {
    expect(deepAssign({ list: [1, 2] }, { list: [3] })).toEqual({ list: [3] })
  })

  it('源 undefined 跳过，保留目标原值', () => {
    expect(deepAssign({ a: 1, b: 2 }, { a: undefined, b: 3 })).toEqual({ a: 1, b: 3 })
  })

  it('源 null 视为有效值覆盖', () => {
    expect(deepAssign({ a: 1 }, { a: null })).toEqual({ a: null })
  })
})
