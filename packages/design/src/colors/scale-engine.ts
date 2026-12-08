import BezierEasing from 'bezier-easing'

import { NEUTRAL_SCALE_NAMES, SCALE_NAMES } from './config.ts'
import * as scalesData from './scales-compact.gen.ts'
import type { Appearance, ColorValue, OklchTuple } from './types.ts'
import { contrastAPCA, deltaEOK, mix, OKLCH, parse, to } from './utils.ts'

export const SCALE_LIBRARY = scalesData as unknown as Record<string, readonly OklchTuple[]>

const DARK_MODE_EASING = [1, 0, 1, 0] as [number, number, number, number]
const LIGHT_MODE_EASING = [0, 2, 0, 2] as [number, number, number, number]
const NEUTRAL_NAMES: readonly string[] = NEUTRAL_SCALE_NAMES
const TUPLE_OF_12 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] as const

/** OKLCH 颜色对象（colorjs.io/fn 内部表示） */
export type OklchColor = { space: typeof OKLCH; coords: [number, number, number]; alpha: number }

export function tupleToColor(tuple: OklchTuple): OklchColor {
  if (tuple.length < 3) {
    throw new Error(`[design] OklchTuple 长度不足：期望 3，实际 ${tuple.length}`)
  }
  return { space: OKLCH, coords: [tuple[0], tuple[1], tuple[2]], alpha: 1 } satisfies OklchColor
}

export function parseColorValue(value: ColorValue, appearance: Appearance = 'light'): OklchColor {
  if (typeof value === 'string') {
    if (isScaleName(value)) {
      const suffix = appearance === 'dark' ? 'Dark' : 'Light'
      const key = `${value}${suffix}`
      const scale = SCALE_LIBRARY[key]
      const step9 = scale?.[8]
      if (step9) return tupleToColor(step9 as unknown as OklchTuple)
    }
    try {
      const raw = parse(value)
      const converted = to(raw, 'oklch')
      const coords = [...converted.coords].map((c) => (Number.isFinite(c) ? c : 0)) as [number, number, number]
      return { space: OKLCH, coords, alpha: 1 }
    } catch (cause) {
      throw new Error(`[design] 无法解析颜色 "${value}"：${cause instanceof Error ? cause.message : String(cause)}`, {
        cause,
      })
    }
  }
  return tupleToColor(value)
}

function isScaleName(value: string): boolean {
  return (SCALE_NAMES as readonly string[]).includes(value)
}

export function tupleFromColor(c: OklchColor): OklchTuple {
  const [l, ch, h] = c.coords
  return [Number.isFinite(l) ? l : 0, Number.isFinite(ch) ? ch : 0, h == null || !Number.isFinite(h) ? 0 : h]
}

export function buildColorScaleLibrary(library: Record<string, readonly OklchTuple[]>): Record<string, OklchColor[]> {
  const result: Record<string, OklchColor[]> = {}
  for (const [key, scale] of Object.entries(library)) {
    result[key] = scale.map(tupleToColor)
  }
  return result
}

/**
 * SCALE_LIBRARY 的模块级缓存：色板数据不可变，OklchColor 转换只做一次。
 * 单次构造约 72 个 scale × 12 颜色 = 864 个 OklchColor。
 */
let _colorScaleLibraryCache: Record<string, OklchColor[]> | null = null

export function getColorScaleLibrary(): Record<string, OklchColor[]> {
  if (!_colorScaleLibraryCache) {
    _colorScaleLibraryCache = buildColorScaleLibrary(SCALE_LIBRARY)
  }
  return _colorScaleLibraryCache
}

/**
 * 按 appearance 过滤后的色板库缓存：dark → *Dark 后缀，light → *Light 后缀。
 * getScaleFromColor 的最近邻搜索要求库与 source 同亮度域；
 * 混入另一亮度域会产生亮暗杂交阶（L 可穿 0）。
 */
const _appearanceScalesCache: Record<Appearance, Record<string, OklchColor[]> | null> = {
  light: null,
  dark: null,
}

export function getAppearanceScales(appearance: Appearance): Record<string, OklchColor[]> {
  const cached = _appearanceScalesCache[appearance]
  if (cached) return cached
  const suffix = appearance === 'dark' ? 'Dark' : 'Light'
  const filtered: Record<string, OklchColor[]> = {}
  for (const [key, scale] of Object.entries(getColorScaleLibrary())) {
    if (key.endsWith(suffix)) filtered[key] = scale
  }
  _appearanceScalesCache[appearance] = filtered
  return filtered
}

export function fallbackColor(scales: Record<string, OklchColor[]>): OklchColor {
  const firstScale = Object.values(scales)[0]
  const firstColor = firstScale?.[0]
  return firstColor ?? { space: OKLCH, coords: [0, 0, 0], alpha: 1 }
}

export function getScaleFromColor(
  source: OklchColor,
  scales: Record<string, OklchColor[]>,
  backgroundColor: OklchColor,
): OklchColor[] {
  const allColors: { scale: string; color: OklchColor; distance: number }[] = []

  for (const [name, scale] of Object.entries(scales)) {
    for (const color of scale) {
      const distance = deltaEOK(source, color)
      allColors.push({ scale: name, distance, color })
    }
  }

  allColors.sort((a, b) => a.distance - b.distance)

  const closestColors = allColors.filter((color, i, arr) => i === arr.findIndex((v) => v.scale === color.scale))

  const allAreGrays = closestColors.every((c) => NEUTRAL_NAMES.includes(c.scale))
  if (!allAreGrays && NEUTRAL_NAMES.includes(closestColors[0]?.scale ?? '')) {
    while (closestColors[1] && NEUTRAL_NAMES.includes(closestColors[1].scale)) {
      closestColors.splice(1, 1)
    }
  }

  const colorA = closestColors[0] ?? { distance: 0, scale: '', color: fallbackColor(scales) }
  const colorB = closestColors[1] ?? closestColors[0] ?? { distance: 0, scale: '', color: fallbackColor(scales) }

  const a = colorB.distance
  const b = colorA.distance
  const c = deltaEOK(colorA.color, colorB.color)

  let ratio = 0

  if (b > 1e-10 && c > 1e-10) {
    const cosA = (b ** 2 + c ** 2 - a ** 2) / (2 * b * c)
    const radA = Math.acos(Math.max(-1, Math.min(1, cosA)))
    const sinA = Math.sin(radA)

    const cosB = (a ** 2 + c ** 2 - b ** 2) / (2 * a * c)
    const radB = Math.acos(Math.max(-1, Math.min(1, cosB)))
    const sinB = Math.sin(radB)

    const tanC1 = cosA / sinA
    const tanC2 = cosB / sinB
    ratio = Math.max(0, tanC1 / tanC2) * 0.5
  }

  const scaleA = scales[colorA.scale]
  const scaleB = scales[colorB.scale]

  if (!scaleA || !scaleB) return []

  const scale = TUPLE_OF_12.map((i) => {
    const aColor = scaleA[i]
    const bColor = scaleB[i]
    if (!aColor || !bColor) return { space: OKLCH, coords: [0, 0, 0], alpha: 1 }
    const mixed = mix(aColor, bColor, ratio)
    const result = to(mixed, 'oklch')
    return { space: OKLCH, coords: [...result.coords] as [number, number, number], alpha: 1 }
  }) as OklchColor[]

  const sorted = [...scale].sort((a, b) => deltaEOK(source, a) - deltaEOK(source, b))
  const baseColor = sorted[0]
  if (!baseColor) return scale

  const ratioC = source.coords[1] / baseColor.coords[1]

  for (const color of scale) {
    color.coords[1] = Math.min(source.coords[1] * 1.5, color.coords[1] * ratioC)
    color.coords[2] = source.coords[2]
  }

  const scale0 = scale[0]
  if (scale0 && scale0.coords[0] > 0.5) {
    const lightnessScale = scale.map(({ coords }) => coords[0])
    const backgroundL = Math.max(0, Math.min(1, backgroundColor.coords[0]))
    const newLightnessScale = transposeProgressionStart(backgroundL, [1, ...lightnessScale], LIGHT_MODE_EASING)
    newLightnessScale.shift()
    newLightnessScale.forEach((lightness, i) => {
      const s = scale[i]
      if (s) s.coords[0] = lightness
    })
    return scale
  }

  const ease: typeof DARK_MODE_EASING = [...DARK_MODE_EASING]
  const referenceBackgroundColorL = scale0?.coords[0] ?? 0
  const backgroundColorL = Math.max(0, Math.min(1, backgroundColor.coords[0]))
  const ratioL = backgroundColorL / (referenceBackgroundColorL || 0.01)

  if (ratioL > 1) {
    const maxRatio = 1.5
    for (let i = 0; i < ease.length; i++) {
      const metaRatio = (ratioL - 1) * (maxRatio / (maxRatio - 1))
      ease[i] = ratioL > maxRatio ? 0 : Math.max(0, (ease[i] ?? 0) * (1 - metaRatio))
    }
  }

  const lightnessScale = scale.map(({ coords }) => coords[0])
  const newLightnessScale = transposeProgressionStart(
    backgroundColorL,
    lightnessScale,
    ease as [number, number, number, number],
  )

  newLightnessScale.forEach((lightness, i) => {
    const s = scale[i]
    if (s) s.coords[0] = lightness
  })

  return scale
}

export function getSolidPair(scale: OklchColor[], accentBaseColor: OklchColor): [OklchColor, OklchColor] {
  const referenceBackgroundColor = scale[0]
  if (!referenceBackgroundColor) return [accentBaseColor, getTextColor(accentBaseColor)]

  const distance = deltaEOK(accentBaseColor, referenceBackgroundColor) * 100

  if (distance < 25) {
    const step9Color = scale[8]
    if (!step9Color) return [accentBaseColor, getTextColor(accentBaseColor)]
    return [step9Color, getTextColor(step9Color)]
  }

  return [accentBaseColor, getTextColor(accentBaseColor)]
}

export function getSolidHoverColor(source: OklchColor, allScales: OklchColor[][]): OklchColor {
  const [L, C, H] = source.coords
  const newL = L > 0.4 ? L - 0.03 / (L + 0.1) : L + 0.03 / (L + 0.1)
  const newC = L > 0.4 && !Number.isNaN(H) ? C * 0.93 : C
  const solidHoverColor: OklchColor = { space: OKLCH, coords: [newL, newC, H], alpha: 1 }

  let closestColor = solidHoverColor
  let minDistance = Infinity

  for (const scale of allScales) {
    for (const color of scale) {
      const distance = deltaEOK(solidHoverColor, color)
      if (distance < minDistance) {
        minDistance = distance
        closestColor = color
      }
    }
  }

  solidHoverColor.coords[1] = closestColor.coords[1]
  solidHoverColor.coords[2] = closestColor.coords[2]

  return solidHoverColor
}

export function getTextColor(background: OklchColor): OklchColor {
  const white: OklchColor = { space: OKLCH, coords: [1, 0, 0], alpha: 1 }

  if (Math.abs(contrastAPCA(white, background)) < 40) {
    const [, C, H] = background.coords
    return { space: OKLCH, coords: [0.25, Math.max(0.08 * C, 0.04), H], alpha: 1 }
  }

  return white
}

/**
 * 对 scale 执行 step9/step10 校正（对应 Radix Colors 的 getStep9Colors + getButtonHoverColor）。
 * 就地修改 scale[8] 和 scale[9]，返回校正后的 solid 与对比色。
 *
 * @param scale - 12 步色阶（会被就地修改 step9/step10）
 * @param baseColor - 原始输入颜色
 * @returns [solid, contrast] 元组
 */
export function applySolidCorrection(scale: OklchColor[], baseColor: OklchColor): [OklchColor, OklchColor] {
  const [solid, contrast] = getSolidPair(scale, baseColor)
  scale[8] = solid
  scale[9] = getSolidHoverColor(solid, [scale])
  return [solid, contrast]
}

function transposeProgressionStart(to: number, arr: number[], curve: [number, number, number, number]): number[] {
  const fn = BezierEasing(...curve)
  return arr.map((n, i, array) => {
    const lastIndex = array.length - 1
    const first = array[0] ?? to
    const diff = first - to
    return n - diff * fn(1 - i / lastIndex)
  })
}
