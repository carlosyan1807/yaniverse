import { describe, expect, it } from 'vitest'

import { computeAlphaColor } from '../alpha.ts'
import { buildColors, resolvePaletteConfig } from '../css.ts'
import type { OklchTuple } from '../types.ts'
import { formatOklchAlpha } from '../utils.ts'

describe('computeAlphaColor - 核心算法', () => {
  const white: OklchTuple = [1, 0, 0]
  const black: OklchTuple = [0, 0, 0]

  it('目标色 === 背景色 → alpha ≈ 0', () => {
    const { alpha } = computeAlphaColor(white, white)
    expect(alpha).toBeCloseTo(0, 1)
  })

  it('纯黑 on 白底 → alpha ≈ 1', () => {
    const { alpha } = computeAlphaColor(black, white)
    expect(alpha).toBeGreaterThan(0.9)
  })

  it('纯白 on 黑底 → alpha ≈ 1', () => {
    const { alpha } = computeAlphaColor(white, black)
    expect(alpha).toBeGreaterThan(0.9)
  })

  it('强制 targetAlpha（ceil 到 1/255 精度）', () => {
    const { alpha } = computeAlphaColor([0.5, 0.1, 200], white, 0.5)
    expect(alpha).toBeCloseTo(0.5, 1)
  })

  it('返回 oklch 元组 + alpha', () => {
    const result = computeAlphaColor([0.5418, 0.1789, 288.1], white)
    expect(result.tuple).toHaveLength(3)
    expect(result.alpha).toBeGreaterThan(0)
    expect(result.alpha).toBeLessThanOrEqual(1)
    for (const v of result.tuple) {
      expect(Number.isFinite(v)).toBe(true)
    }
  })
})

describe('formatOklchAlpha', () => {
  it('基本格式', () => {
    expect(formatOklchAlpha([0.5418, 0.1789, 288.1], 0.12)).toBe('oklch(54.18% 0.1789 288.1 / 0.12)')
  })

  it('alpha 压尾零', () => {
    expect(formatOklchAlpha([1, 0, 0], 1)).toBe('oklch(100.00% 0.0000 0 / 1)')
    expect(formatOklchAlpha([0, 0, 0], 0.1)).toBe('oklch(0.00% 0.0000 0 / 0.1)')
  })

  it('NaN hue 归 0', () => {
    expect(formatOklchAlpha([0.5, 0.1, Number.NaN], 0.5)).toBe('oklch(50.00% 0.1000 0 / 0.5)')
  })
})

describe('buildColors - alpha 变体集成', () => {
  const config = resolvePaletteConfig(
    {
      brand: 'violet',
      neutral: 'mauve',
      backgroundLight: '#ffffff',
      statusColors: { info: '#3b82f6', danger: '#ef4444' },
    },
    'light',
  )
  const output = buildColors(config)

  it('所有语义 token 均有 -a 变体', () => {
    expect(output.roles['surface-a']).toBeTruthy()
    expect(output.roles['ui-a']).toBeTruthy()
    expect(output.roles['edge-a']).toBeTruthy()
    expect(output.roles['seam-a']).toBeTruthy()
    expect(output.roles['canvas-a']).toBeTruthy()
    expect(output.roles['ink-a']).toBeTruthy()
    expect(output.roles['edge-hover-a']).toBeTruthy()
    expect(output.roles['on-neutral-a']).toBeTruthy()
  })

  it('brand 全部 token 有 -a 变体', () => {
    expect(output.roles['primary-a']).toBeTruthy()
    expect(output.roles['primary-surface-a']).toBeTruthy()
    expect(output.roles['primary-hover-a']).toBeTruthy()
    expect(output.roles['primary-edge-a']).toBeTruthy()
    expect(output.roles['on-primary-a']).toBeTruthy()
  })

  it('status 全量 token 有 -a 变体', () => {
    expect(output.roles['info-a']).toBeTruthy()
    expect(output.roles['danger-a']).toBeTruthy()
    expect(output.roles['info-surface-a']).toBeTruthy()
    expect(output.roles['info-edge-a']).toBeTruthy()
    expect(output.roles['info-canvas-a']).toBeTruthy()
    expect(output.roles['on-info-a']).toBeTruthy()
  })

  it('-a 值格式为 oklch(... / alpha)', () => {
    expect(output.roles['surface-a']).toMatch(/^oklch\(.+ \/ [\d.]+\)$/)
    expect(output.roles['primary-a']).toMatch(/^oklch\(.+ \/ [\d.]+\)$/)
  })

  it('themeTokens 包含 -a 映射', () => {
    expect(output.themeTokens['--color-surface-a']).toBe('var(--surface-a)')
    expect(output.themeTokens['--color-primary-a']).toBe('var(--primary-a)')
  })
})

describe('buildColors - 自定义 semanticMap', () => {
  it('自定义 token 均生成 -a', () => {
    const config = resolvePaletteConfig(
      {
        brand: 'violet',
        neutral: 'mauve',
        backgroundLight: '#ffffff',
        semanticMap: {
          bg: 1,
          card: 2,
          edge: 7,
          heading: 12,
        },
      },
      'light',
    )
    const output = buildColors(config)
    expect(output.roles['bg-a']).toBeTruthy()
    expect(output.roles['card-a']).toBeTruthy()
    expect(output.roles['edge-a']).toBeTruthy()
    expect(output.roles['heading-a']).toBeTruthy()
  })
})
