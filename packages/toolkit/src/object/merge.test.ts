import { describe, expect, it } from 'vitest'

import { merge } from './merge.ts'

describe('merge', () => {
  it('突变 target 全深合并', () => {
    const target = { a: { x: 1 }, list: [1, 2] }
    const result = merge(target, { a: { y: 2 }, list: [9] })
    expect(result).toBe(target)
    expect(target).toEqual({ a: { x: 1, y: 2 }, list: [9, 2] })
  })

  it('数组按索引递归合并', () => {
    expect(merge({ list: [1, 2, 3] }, { list: [9] })).toEqual({ list: [9, 2, 3] })
  })

  it('源 undefined 跳过', () => {
    const target = { a: 1, b: 2 }
    merge(target, { a: undefined, b: 3 })
    expect(target).toEqual({ a: 1, b: 3 })
  })

  it('源 null 整体覆盖', () => {
    const target = { a: 1 }
    merge(target, { a: null })
    expect(target).toEqual({ a: null })
  })
})
