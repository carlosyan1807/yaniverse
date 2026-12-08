import { describe, expect, it } from 'vitest'

import { deepMerge } from './deep-merge.ts'

describe('deepMerge', () => {
  it('不可变全深合并，返回新对象', () => {
    const target = { a: { x: 1 }, list: [1, 2] }
    const source = { a: { y: 2 }, list: [9] }
    const result = deepMerge(target, source)
    expect(result).toEqual({ a: { x: 1, y: 2 }, list: [9, 2] })
    expect(result).not.toBe(target)
    expect(target).toEqual({ a: { x: 1 }, list: [1, 2] })
  })

  it('数组按索引递归合并', () => {
    expect(deepMerge({ list: [1, 2, 3] }, { list: [9, { a: 1 }] })).toEqual({
      list: [9, { a: 1 }, 3],
    })
  })

  it('源 undefined 跳过，null 覆盖', () => {
    expect(deepMerge({ a: 1, b: 2 }, { a: undefined, b: null })).toEqual({ a: 1, b: null })
  })
})
