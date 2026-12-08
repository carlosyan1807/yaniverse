/**
 * token parity 锁：特效侧调参与 design 主题同值。
 *
 * easing 声明 ×3（ripple/ring/bar；dim 纯 CSS 无 easing）+ duration 缺省 +
 * 径向实色截止是"JS/TS 侧字面量 ↔ CSS token/类值"双生项
 *（opacity/几何等其余项均单源）；token 改名/改值时本文件先红，修双侧。
 * 跨包读 design 源码是测试专用耦合，已注释，不进运行时。
 */
import fs from 'node:fs'
import path from 'node:path'

import { describe, expect, it } from 'vitest'

import { RIPPLE_SOLID_STOP } from '@yaniverse/design/recipes'

import { barEasing } from '../effects/bar.ts'
import { ringEasing } from '../effects/ring.ts'
import { rippleEasing } from '../effects/ripple.ts'
import type { EasingDecl } from '../effects/types.ts'
import { DEFAULT_DURATION } from '../use-press-effect.ts'

const DESIGN_STYLES = path.resolve(import.meta.dirname, '../../../../../../design/src/styles')
const DESIGN_RECIPE = path.resolve(import.meta.dirname, '../../../../../../design/src/recipes/press-effect.ts')

function cssVar(file: string, name: string): string {
  const text = fs.readFileSync(path.join(DESIGN_STYLES, file), 'utf8')
  const escaped = name.replace(/-/g, '\\-')
  const match = text.match(new RegExp(`${escaped}\\s*:\\s*([^;]+);`))
  if (!match?.[1]) throw new Error(`token ${name} not found in ${file}`)
  return match[1].replace(/\s+/g, '')
}

const EFFECT_EASINGS: Array<[string, EasingDecl]> = [
  ['ripple', rippleEasing],
  ['ring', ringEasing],
  ['bar', barEasing],
]

describe('press-effect token parity', () => {
  it('easing fallback 与 easing.css 同值', () => {
    for (const [effect, { token, fallback }] of EFFECT_EASINGS) {
      expect(cssVar('easing.css', token), effect).toBe(fallback.replace(/\s+/g, ''))
    }
  })

  it('duration 缺省与 --duration-normal 同值', () => {
    const raw = cssVar('globals.css', '--duration-normal')
    expect(DEFAULT_DURATION).toBe(Number.parseInt(raw, 10))
  })

  it('径向渐变实色止点与 RIPPLE_SOLID_STOP 同值', () => {
    const text = fs.readFileSync(DESIGN_RECIPE, 'utf8')
    // Tailwind 任意值用下划线表空格（currentColor_65%），两侧写法都要能锁
    const match = text.match(/radial-gradient\(closest-side,currentColor[_\s]+([\d.]+)%/)
    if (!match?.[1]) throw new Error('radial-gradient solid stop not found in press-effect recipe')
    expect(Number.parseFloat(match[1]) / 100).toBe(RIPPLE_SOLID_STOP)
  })
})
