import { describe, expect, it, vi } from 'vitest'

import { randomInt } from './int.ts'

describe('randomInt - 区间语义', () => {
  it('单参：取 [0, max) 的整数', () => {
    const spy = vi.spyOn(Math, 'random').mockReturnValue(0)
    expect(randomInt(10)).toBe(0)

    spy.mockReturnValue(0.999999)
    expect(randomInt(10)).toBe(9)
    spy.mockRestore()
  })

  it('双参：取 [min, max) 的整数，上界不包含', () => {
    const spy = vi.spyOn(Math, 'random').mockReturnValue(0)
    expect(randomInt(5, 10)).toBe(5)

    spy.mockReturnValue(0.999999)
    expect(randomInt(5, 10)).toBe(9)
    spy.mockRestore()
  })

  it('负区间与跨零区间', () => {
    const spy = vi.spyOn(Math, 'random').mockReturnValue(0.5)
    expect(randomInt(-10, 0)).toBe(-5)
    expect(randomInt(-5, 5)).toBe(0)
    spy.mockRestore()
  })

  it('区间宽度为 1 时退化为单值', () => {
    expect(randomInt(3, 4)).toBe(3)
  })

  it('结果恒为整数（多次采样）', () => {
    for (let i = 0; i < 50; i++) {
      expect(Number.isInteger(randomInt(-10, 10))).toBe(true)
    }
  })
})

describe('randomInt - 非法输入', () => {
  it('max 小于 min 抛错', () => {
    expect(() => randomInt(10, 5)).toThrow('[randomInt] 最大值不能小于最小值。')
  })
})
