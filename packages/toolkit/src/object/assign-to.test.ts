import { describe, expect, it } from 'vitest'

import { assignTo } from './assign-to.ts'

describe('assignTo', () => {
  it('突变 target 并返回同一引用', () => {
    const target = { a: 1 }
    const result = assignTo(target, { b: 2 })
    expect(result).toBe(target)
    expect(target).toEqual({ a: 1, b: 2 })
  })

  it('源覆盖目标同名键', () => {
    const target = { a: 1 }
    assignTo(target, { a: 2 })
    expect(target).toEqual({ a: 2 })
  })
})
