import { describe, expect, it } from 'vitest'

import { clamp } from './clamp.ts'

describe('clamp - 双参（仅上界）', () => {
  it('超过上界钳制到上界，未超过原样返回', () => {
    expect(clamp(15, 10)).toBe(10)
    expect(clamp(5, 10)).toBe(5)
    expect(clamp(10, 10)).toBe(10)
  })
})

describe('clamp - 三参（区间钳制）', () => {
  it('双向钳制，边界值原样返回', () => {
    expect(clamp(15, 0, 10)).toBe(10)
    expect(clamp(3, 5, 10)).toBe(5)
    expect(clamp(7, 0, 10)).toBe(7)
    expect(clamp(0, 0, 10)).toBe(0)
    expect(clamp(10, 0, 10)).toBe(10)
  })

  it('负区间', () => {
    expect(clamp(-15, -10, 0)).toBe(-10)
    expect(clamp(5, -10, 0)).toBe(0)
    expect(clamp(-5, -10, 0)).toBe(-5)
  })

  it('min 大于 max 时按 min(max(value, min), max) 次序取 max 参数', () => {
    expect(clamp(5, 10, 0)).toBe(0)
  })
})
