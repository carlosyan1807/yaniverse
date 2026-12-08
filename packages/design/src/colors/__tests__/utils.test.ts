import { describe, expect, it } from 'vitest'

import { DEFAULT_TINT_STRENGTH } from '../config.ts'
import { tintScale, toOklchString } from '../theme.ts'
import type { OklchTuple } from '../types.ts'
import { checkContrastAPCA, checkContrastWCAG21, kebab } from '../utils.ts'

describe('kebab - camelCase → kebab-case（语义键场景）', () => {
  it('camelCase 转换', () => {
    expect(kebab('textMuted')).toBe('text-muted')
    expect(kebab('uiHover')).toBe('ui-hover')
    expect(kebab('uiActive')).toBe('ui-active')
    expect(kebab('solidHover')).toBe('solid-hover')
  })

  it('首字母小写保持', () => {
    expect(kebab('canvas')).toBe('canvas')
    expect(kebab('surface')).toBe('surface')
  })
})

describe('toOklchString - OKLCH 元组 → CSS 字符串', () => {
  it('精度：L 两位百分比 / C 四位 / H 两位', () => {
    expect(toOklchString([0.5418, 0.1789, 288.1])).toBe('oklch(54.18% 0.1789 288.1)')
    expect(toOklchString([1, 0, 0])).toBe('oklch(100.00% 0.0000 0)')
    expect(toOklchString([0, 0, 0])).toBe('oklch(0.00% 0.0000 0)')
  })

  it('NaN / null hue 降为 0', () => {
    expect(toOklchString([0.5, 0.1, Number.NaN])).toBe('oklch(50.00% 0.1000 0)')
  })
})

describe('tintScale - 边界', () => {
  const neutral: OklchTuple[] = Array.from({ length: 12 }, (_, i) => [0.1 * i, 0.01 * i, 100 + i] as OklchTuple)
  const brand: OklchTuple[] = Array.from({ length: 12 }, (_, i) => [0.2 * i, 0.02 * i, 200 + i] as OklchTuple)

  it('strength=0 等价 neutral', () => {
    const result = tintScale(neutral, brand, 0)
    expect(result).toEqual(neutral)
  })

  it('strength=1 等价 brand', () => {
    const result = tintScale(neutral, brand, 1)
    expect(result).toEqual(brand)
  })

  it('超过 1 clamp 到 1', () => {
    const result = tintScale(neutral, brand, 2)
    expect(result).toEqual(brand)
  })

  it('低于 0 clamp 到 0', () => {
    const result = tintScale(neutral, brand, -0.5)
    expect(result).toEqual(neutral)
  })

  it('默认 strength=DEFAULT_TINT_STRENGTH 为线性插值', () => {
    const s = DEFAULT_TINT_STRENGTH
    const expected = neutral.map((n, i) => {
      const b = brand[i] ?? n
      return [n[0] + (b[0] - n[0]) * s, n[1] + (b[1] - n[1]) * s, n[2] + (b[2] - n[2]) * s] as OklchTuple
    })
    const result = tintScale(neutral, brand)
    expect(result).toEqual(expected)
  })
})

describe('checkContrastAPCA / checkContrastWCAG21 - 封装层', () => {
  it('黑白 APCA ≈ 106', () => {
    const apca = Math.abs(checkContrastAPCA('#000000', '#ffffff'))
    expect(apca).toBeGreaterThan(100)
  })

  it('黑白 WCAG 2.1 = 21', () => {
    const ratio = checkContrastWCAG21('#000000', '#ffffff')
    expect(ratio).toBeCloseTo(21, 0)
  })

  it('同色对比度为 0 / 1', () => {
    expect(Math.abs(checkContrastAPCA('#888888', '#888888'))).toBeLessThan(1)
    expect(checkContrastWCAG21('#888888', '#888888')).toBeCloseTo(1, 1)
  })
})
