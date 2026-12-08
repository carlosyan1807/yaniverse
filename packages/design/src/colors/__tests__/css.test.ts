import { describe, expect, it } from 'vitest'

import { buildCSSPalette, buildCSSVariables, resolvePaletteConfig } from '../css.ts'
import type { CSSSelectors, PaletteConfig } from '../types.ts'

const basePalette: PaletteConfig = {
  brand: 'violet',
  neutral: 'mauve',
  backgroundLight: '#ffffff',
  backgroundDark: '#111111',
}

const baseSelectors: CSSSelectors = {
  light: ':root, [data-appearance=light]',
  dark: '[data-appearance=dark]',
  emitColorScheme: true,
}

describe('buildCSSPalette - 完整 CSS 输出', () => {
  const css = buildCSSPalette(basePalette, baseSelectors)

  it('包含 @custom-variant dark', () => {
    expect(css).toContain('@custom-variant dark')
  })

  it('包含 light / dark 选择器块', () => {
    expect(css).toContain(':root, [data-appearance=light] {')
    expect(css).toContain('[data-appearance=dark] {')
  })

  it('包含 color-scheme 声明', () => {
    expect(css).toContain('color-scheme: light;')
    expect(css).toContain('color-scheme: dark;')
  })

  it('包含 @theme inline 块', () => {
    expect(css).toContain('@theme inline {')
    expect(css).toContain('--color-canvas: var(--canvas);')
    expect(css).toContain('--color-primary: var(--primary);')
  })

  it('CSS 快照', () => {
    expect(css).toMatchSnapshot()
  })
})

describe('buildCSSPalette - variablePrefix', () => {
  const css = buildCSSPalette(basePalette, { ...baseSelectors, variablePrefix: 'yv' })

  it('底层变量带前缀', () => {
    expect(css).toContain('--yv-canvas:')
    expect(css).toContain('--yv-primary:')
  })

  it('@theme inline 映射到前缀变量', () => {
    expect(css).toContain('--color-canvas: var(--yv-canvas);')
    expect(css).toContain('--color-primary: var(--yv-primary);')
  })

  it('无前缀变量不存在', () => {
    expect(css).not.toMatch(/--canvas:/)
  })
})

describe('buildCSSPalette - emitColorScheme=false', () => {
  const css = buildCSSPalette(basePalette, { ...baseSelectors, emitColorScheme: false })

  it('不输出 color-scheme', () => {
    expect(css).not.toContain('color-scheme')
  })
})

describe('buildCSSPalette - customVariantDark=false', () => {
  const css = buildCSSPalette(basePalette, { ...baseSelectors, customVariantDark: false })

  it('不输出 @custom-variant', () => {
    expect(css).not.toContain('@custom-variant')
  })
})

describe('buildCSSVariables - 分离输出', () => {
  const light = resolvePaletteConfig(basePalette, 'light')
  const dark = resolvePaletteConfig(basePalette, 'dark')
  const vars = buildCSSVariables(light, dark)

  it('light / dark 块均含语义键', () => {
    expect(vars.light).toContain('--canvas:')
    expect(vars.dark).toContain('--canvas:')
  })

  it('themeInline 含 @theme inline', () => {
    expect(vars.themeInline).toContain('@theme inline {')
  })
})

describe('resolvePaletteConfig - 默认值 resolve', () => {
  it('不传 background 时使用常量默认值', () => {
    const light = resolvePaletteConfig({ brand: 'violet', neutral: 'mauve' }, 'light')
    const dark = resolvePaletteConfig({ brand: 'violet', neutral: 'mauve' }, 'dark')
    expect(light.background).toBe('#ffffff')
    expect(dark.background).toBe('#111111')
  })

  it('tinted / tintStrength 有默认值', () => {
    const config = resolvePaletteConfig({ brand: 'violet', neutral: 'mauve' }, 'light')
    expect(config.tinted).toBe(false)
    expect(config.tintStrength).toBe(0.15)
  })

  it('semanticMap 有默认值', () => {
    const config = resolvePaletteConfig({ brand: 'violet', neutral: 'mauve' }, 'light')
    expect(config.semanticMap.canvas).toBe(1)
    expect(config.semanticMap.ink).toBe(12)
    expect(config.semanticMap.surface).toBe(2)
  })
})
