import { describe, expect, it } from 'vitest'

import { percentage } from './percentage.ts'

describe('percentage - 基础', () => {
  it('双参：区间 [0, max]', () => {
    expect(percentage(50, 200)).toBe(25)
    expect(percentage(200, 200)).toBe(100)
    expect(percentage(0, 200)).toBe(0)
  })

  it('三参：区间 [min, max]', () => {
    expect(percentage(75, 50, 100)).toBe(50)
    expect(percentage(50, 50, 100)).toBe(0)
    expect(percentage(100, 50, 100)).toBe(100)
  })
})

describe('percentage - 越界诚实返回（不 clamp）', () => {
  it('超上界返回 > 100', () => {
    expect(percentage(150, 0, 100)).toBe(150)
    expect(percentage(125, 50, 100)).toBe(150)
  })

  it('低于下界返回负值', () => {
    expect(percentage(20, 50, 100)).toBe(-60)
    expect(percentage(-50, 0, 200)).toBe(-25)
  })
})

describe('percentage - 非法区间（不 throw）', () => {
  it('max === min 且 value === min 得 NaN（0/0）', () => {
    expect(percentage(100, 100, 100)).toBeNaN()
  })

  it('max === min 且 value !== min 得 Infinity', () => {
    expect(percentage(200, 100, 100)).toBe(Infinity)
  })
})
