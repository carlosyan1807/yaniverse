import { describe, expect, it } from 'vitest'

import { nextSafeInt } from './next-safe-int.ts'

describe('nextSafeInt', () => {
  it('无参时返回 1', () => {
    expect(nextSafeInt()).toBe(1)
  })

  it('递增 1', () => {
    expect(nextSafeInt(0)).toBe(1)
    expect(nextSafeInt(5)).toBe(6)
    expect(nextSafeInt(41)).toBe(42)
  })

  it('达到安全整数上限后回到 0', () => {
    expect(nextSafeInt(Number.MAX_SAFE_INTEGER)).toBe(0)
    expect(nextSafeInt(Number.MAX_SAFE_INTEGER - 1)).toBe(Number.MAX_SAFE_INTEGER)
  })

  it('非整数抛错', () => {
    expect(() => nextSafeInt(1.5)).toThrow('参数无效')
    expect(() => nextSafeInt(Number.NaN)).toThrow('参数无效')
    expect(() => nextSafeInt(Number.POSITIVE_INFINITY)).toThrow('参数无效')
  })

  it('负数抛错', () => {
    expect(() => nextSafeInt(-1)).toThrow('参数无效')
  })

  it('错误信息带原值与类型', () => {
    expect(() => nextSafeInt(-1)).toThrow('收到 -1（类型：number）')
  })
})
