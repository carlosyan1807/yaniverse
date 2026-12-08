import { describe, expect, it } from 'vitest'

import { buildColors, resolvePaletteConfig } from '../css.ts'
import { parseColorValue, tupleToColor } from '../scale-engine.ts'
import type { OklchTuple, PaletteConfig, ResolvedPaletteConfig } from '../types.ts'
import { checkContrastAPCA } from '../utils.ts'

const APCA_MIN = 60

function apcaBetween(fgStr: string, bgStr: string): number {
  return Math.abs(checkContrastAPCA(fgStr, bgStr))
}

function getRole(roles: Record<string, string>, name: string): string {
  const v = roles[name]
  if (!v) throw new Error(`role "${name}" not found`)
  return v
}

function resolve(palette: PaletteConfig, appearance: 'light' | 'dark'): ResolvedPaletteConfig {
  return resolvePaletteConfig(palette, appearance)
}

describe('buildColors - snapshot baseline', () => {
  describe('case 1: violet/mauve/light (default baseline)', () => {
    const config = resolve({ brand: 'violet', neutral: 'mauve', backgroundLight: '#ffffff' }, 'light')
    const output = buildColors(config)

    it('roles 字典快照', () => {
      expect(output.roles).toMatchSnapshot()
    })

    it('raw.brandScale / raw.neutral 快照', () => {
      expect({
        brand: output.raw.brand as OklchTuple[],
        neutral: output.raw.neutral as OklchTuple[],
      }).toMatchSnapshot()
    })

    it('primary 与 on-primary APCA ≥ 60', () => {
      const apca = apcaBetween(getRole(output.roles, 'on-primary'), getRole(output.roles, 'primary'))
      expect(apca).toBeGreaterThanOrEqual(APCA_MIN)
    })
  })

  describe('case 2: violet/mauve/dark', () => {
    const config = resolve({ brand: 'violet', neutral: 'mauve', backgroundDark: '#111111' }, 'dark')
    const output = buildColors(config)

    it('roles 字典快照', () => {
      expect(output.roles).toMatchSnapshot()
    })

    it('primary 与 on-primary APCA ≥ 60', () => {
      const apca = apcaBetween(getRole(output.roles, 'on-primary'), getRole(output.roles, 'primary'))
      expect(apca).toBeGreaterThanOrEqual(APCA_MIN)
    })
  })

  describe('case 3: brand=#000000 纯黑极端走 neutral fallback', () => {
    const config = resolve({ brand: '#000000', neutral: 'mauve', backgroundLight: '#ffffff' }, 'light')
    const output = buildColors(config)

    it('roles 字典快照', () => {
      expect(output.roles).toMatchSnapshot()
    })

    it('brandScale 派生自 neutral（fallback），step1-8 一致', () => {
      for (let i = 0; i < 8; i++) {
        expect(output.raw.brand[i]).toEqual(output.raw.neutral[i])
      }
    })
  })

  describe('case 4: brand=#3b82f6 hex 输入 / neutral=slate', () => {
    const config = resolve({ brand: '#3b82f6', neutral: 'slate', backgroundLight: '#ffffff' }, 'light')
    const output = buildColors(config)

    it('roles 字典快照', () => {
      expect(output.roles).toMatchSnapshot()
    })

    it('primary 与 on-primary APCA ≥ 60', () => {
      const apca = apcaBetween(getRole(output.roles, 'on-primary'), getRole(output.roles, 'primary'))
      expect(apca).toBeGreaterThanOrEqual(APCA_MIN)
    })
  })

  describe('case 5: statusColors (info/success/warning/danger)', () => {
    const config = resolve(
      {
        brand: 'violet',
        neutral: 'mauve',
        backgroundLight: '#ffffff',
        statusColors: {
          info: '#3b82f6',
          success: '#10b981',
          warning: '#f59e0b',
          danger: '#ef4444',
        },
      },
      'light',
    )
    const output = buildColors(config)

    it('roles 字典快照', () => {
      expect(output.roles).toMatchSnapshot()
    })

    it('每个 status 派生 surface/edge/solid/hover + on-{name} 五个角色', () => {
      for (const name of ['info', 'success', 'warning', 'danger']) {
        for (const role of [name, `${name}-surface`, `${name}-edge`, `${name}-hover`]) {
          expect(output.roles[role], `${role} should exist`).toBeTruthy()
        }
        expect(output.roles[`on-${name}`], `on-${name} should exist`).toBeTruthy()
      }
    })

    it('status on-{name} 对比度达标（APCA ≥ 40，算法保证值）', () => {
      const STATUS_APCA_MIN = 40
      for (const name of ['info', 'success', 'warning', 'danger']) {
        const solid = getRole(output.roles, name)
        const text = getRole(output.roles, `on-${name}`)
        const apca = apcaBetween(text, solid)
        expect(apca, `on-${name} vs ${name} APCA=${apca.toFixed(1)}`).toBeGreaterThanOrEqual(STATUS_APCA_MIN)
      }
    })
  })

  describe('case 6: customRoles', () => {
    const config = resolve(
      {
        brand: 'violet',
        neutral: 'mauve',
        backgroundLight: '#ffffff',
        customRoles: {
          accent: { color: 'pink', tokens: ['surface', 'edge', 'solid', 'ink'] },
        },
      },
      'light',
    )
    const output = buildColors(config)

    it('roles 字典快照', () => {
      expect(output.roles).toMatchSnapshot()
    })

    it('accent 派生 surface/edge/solid/ink 四个角色 + on-accent 对比色', () => {
      expect(output.roles.accent).toBeTruthy()
      expect(output.roles['accent-surface']).toBeTruthy()
      expect(output.roles['accent-edge']).toBeTruthy()
      expect(output.roles['accent-ink']).toBeTruthy()
      expect(output.roles['on-accent']).toBeTruthy()
    })

    it('accent on-accent 对比度达标（APCA ≥ 40）', () => {
      const apca = apcaBetween(getRole(output.roles, 'on-accent'), getRole(output.roles, 'accent'))
      expect(apca).toBeGreaterThanOrEqual(40)
    })
  })
})

describe('buildColors - 关键语义键存在性', () => {
  const config = resolve({ brand: 'violet', neutral: 'mauve', backgroundLight: '#ffffff' }, 'light')
  const output = buildColors(config)

  it('12 个基础语义键全部产出', () => {
    const expected = [
      'canvas',
      'surface',
      'ui',
      'ui-hover',
      'ui-active',
      'seam',
      'edge',
      'edge-hover',
      'neutral',
      'neutral-hover',
      'ink-dim',
      'ink',
    ]
    for (const name of expected) {
      expect(output.roles[name], `--${name} should exist`).toBeTruthy()
    }
  })

  it('中性 on-neutral 对比色产出', () => {
    expect(output.roles['on-neutral']).toBeTruthy()
  })

  it('primary 全套语义角色产出（与 status 同构）', () => {
    const expected = [
      'primary-canvas',
      'primary-surface',
      'primary-ui',
      'primary-ui-hover',
      'primary-ui-active',
      'primary-seam',
      'primary-edge',
      'primary-edge-hover',
      'primary',
      'primary-hover',
      'primary-ink-dim',
      'primary-ink',
      'on-primary',
    ]
    for (const name of expected) {
      expect(output.roles[name], `--${name} should exist`).toBeTruthy()
    }
  })

  it('themeTokens 转发别名存在', () => {
    expect(output.themeTokens['--color-canvas']).toBe('var(--canvas)')
    expect(output.themeTokens['--color-primary']).toBe('var(--primary)')
  })
})

describe('buildColors - 自定义 semanticMap', () => {
  it('多别名映射同一色阶', () => {
    const config = resolve(
      {
        brand: 'violet',
        neutral: 'mauve',
        backgroundLight: '#ffffff',
        semanticMap: {
          canvas: 1,
          surface: 2,
          border: 7,
          edge: 7,
          text: 12,
        },
      },
      'light',
    )
    const output = buildColors(config)
    expect(output.roles.border).toBe(output.roles.edge)
    expect(output.roles.canvas).toBeTruthy()
    expect(output.roles.text).toBeTruthy()
    expect(output.roles.ui).toBeUndefined()
  })
})

describe('buildColors - tinted neutral', () => {
  it('tinted=true 时语义键值 ≠ 未 tint 的 neutral', () => {
    const base = { brand: 'violet', neutral: 'mauve', backgroundLight: '#ffffff' }
    const untinted = buildColors(resolve({ ...base, tinted: false }, 'light'))
    const tinted = buildColors(resolve({ ...base, tinted: true }, 'light'))
    expect(tinted.roles.canvas).not.toBe(untinted.roles.canvas)
  })
})

describe('tupleToColor - 长度校验', () => {
  it('3 元组合法', () => {
    expect(tupleToColor([0.5, 0.1, 200]).coords).toEqual([0.5, 0.1, 200])
  })

  it('不足 3 元组抛错', () => {
    expect(() => tupleToColor([0.5, 0.1] as unknown as OklchTuple)).toThrowError(/OklchTuple 长度不足/)
  })
})

describe('parseColorValue - 运行时校验', () => {
  it('无效 hex 抛带上下文的错误', () => {
    expect(() => parseColorValue('#zzz', 'light')).toThrowError(/\[design\] 无法解析颜色 "#zzz"/)
  })

  it('空字符串抛错', () => {
    expect(() => parseColorValue('', 'light')).toThrowError(/\[design\] 无法解析颜色 ""/)
  })
})
