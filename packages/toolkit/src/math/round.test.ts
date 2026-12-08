import { describe, expect, it } from 'vitest'

import { round } from './round.ts'

describe('round - 基础', () => {
  it('precision 默认为 0，四舍五入到整数', () => {
    expect(round(1.25)).toBe(1)
    expect(round(1.5)).toBe(2)
    expect(round(-1.5)).toBe(-1) // Math.round 的 half-up-toward-∞ 语义
  })

  it('指定精度', () => {
    expect(round(1.23456, 2)).toBe(1.23)
    expect(round(1.23456, 3)).toBe(1.235)
    expect(round(1.5, 0)).toBe(2)
  })
})

describe('round - 浮点误差修正', () => {
  it('1.005 * 100 的浮点坑按预期进位', () => {
    expect(round(1.005, 2)).toBe(1.01)
  })

  it('接近边界但不进位', () => {
    expect(round(1.004, 2)).toBe(1)
    expect(round(2.675, 2)).toBe(2.68)
  })
})

describe('round - 负 precision', () => {
  it('向整数位取整', () => {
    expect(round(1234, -2)).toBe(1200)
    expect(round(1250, -2)).toBe(1300)
    expect(round(1234, -1)).toBe(1230)
  })
})

describe('round - 非有限值传播（不 throw）', () => {
  it('NaN / Infinity 原样返回', () => {
    expect(round(NaN, 2)).toBeNaN()
    expect(round(Infinity, 0)).toBe(Infinity)
    expect(round(-Infinity, 0)).toBe(-Infinity)
  })
})
