import { describe, expect, it, vi } from 'vitest'

import { randomNumber } from './number.ts'

describe('randomNumber - 区间语义', () => {
  it('单参：取 [0, max) 的浮点', () => {
    const spy = vi.spyOn(Math, 'random').mockReturnValue(0)
    expect(randomNumber(10)).toBe(0)

    spy.mockReturnValue(0.5)
    expect(randomNumber(10)).toBe(5)
    spy.mockRestore()
  })

  it('双参：取 [min, max) 的浮点', () => {
    const spy = vi.spyOn(Math, 'random').mockReturnValue(0.5)
    expect(randomNumber(4, 8)).toBe(6)
    spy.mockRestore()
  })

  it('结果落在区间内（多次采样，上界不包含）', () => {
    for (let i = 0; i < 100; i++) {
      const value = randomNumber(2, 3)
      expect(value).toBeGreaterThanOrEqual(2)
      expect(value).toBeLessThan(3)
    }
  })
})

describe('randomNumber - 非法输入', () => {
  it('max 小于 min 抛错', () => {
    expect(() => randomNumber(5, 1)).toThrow('[randomNumber] 最大值不能小于最小值。')
  })
})
