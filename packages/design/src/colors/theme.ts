import { DEFAULT_TINT_STRENGTH, NEUTRAL_SCALE_NAMES } from './config.ts'
import type { OklchColor } from './scale-engine.ts'
import {
  applySolidCorrection,
  getAppearanceScales,
  getScaleFromColor,
  getTextColor,
  parseColorValue,
  tupleFromColor,
  tupleToColor,
} from './scale-engine.ts'
import type { Appearance, ColorValue, OklchTuple } from './types.ts'
import { formatOklch } from './utils.ts'

const NEUTRAL_BY_NAME: Record<string, true> = Object.fromEntries(
  NEUTRAL_SCALE_NAMES.map((name) => [name, true as const]),
)

/**
 * OklchTuple → CSS oklch 字符串（委托 utils.formatOklch，CSS 精度 {L:2,C:4,H:2}）。
 */
export function toOklchString(tuple: OklchTuple): string {
  return formatOklch(tuple)
}

export function generateThemeScales(
  brand: ColorValue,
  neutral: ColorValue,
  background: ColorValue,
  appearance: Appearance,
): {
  brandScale: OklchTuple[]
  brandContrast: OklchTuple
  neutralScale: OklchTuple[]
  background: OklchTuple
} {
  const brandColor = parseColorValue(brand, appearance)
  const neutralColor = parseColorValue(neutral, appearance)
  const bgColor = parseColorValue(background, appearance)
  const colorScales = getAppearanceScales(appearance)

  const prefix = appearance === 'light' ? 'Light' : 'Dark'

  const neutralScalesFiltered: Record<string, OklchColor[]> = {}
  for (const [key, scale] of Object.entries(colorScales)) {
    if (NEUTRAL_BY_NAME[key.slice(0, -prefix.length)]) {
      neutralScalesFiltered[key] = scale
    }
  }
  const neutralScale = getScaleFromColor(neutralColor, neutralScalesFiltered, bgColor)
  let brandScale = getScaleFromColor(brandColor, colorScales, bgColor)

  const brandBase = brandColor.coords
  /**
   * Pure black or white has zero chroma and no meaningful hue to match against.
   * Fall back to the neutral scale so the output palette is still usable.
   */
  const isPureExtreme = (brandBase[0] === 0 && brandBase[1] === 0) || (brandBase[0] === 1 && brandBase[1] === 0)
  if (isPureExtreme) {
    brandScale = neutralScale.map((c) => ({ ...c, coords: [...c.coords] as [number, number, number] }))
  }

  const [, brandContrast] = applySolidCorrection(brandScale, brandColor)

  const step7 = brandScale[7]
  const step9 = brandScale[8]
  const step10 = brandScale[10]
  const step11 = brandScale[11]

  if (step10) {
    step10.coords[1] = Math.min(Math.max(step9?.coords[1] ?? 0, step7?.coords[1] ?? 0), step10.coords[1])
  }
  if (step11) {
    step11.coords[1] = Math.min(Math.max(step9?.coords[1] ?? 0, step7?.coords[1] ?? 0), step11.coords[1])
  }

  return {
    brandScale: brandScale.map(tupleFromColor),
    brandContrast: tupleFromColor(brandContrast),
    neutralScale: neutralScale.map(tupleFromColor),
    background: tupleFromColor(bgColor),
  }
}

export function resolveScale(color: ColorValue, appearance: Appearance, backgroundColor: OklchTuple): OklchTuple[] {
  const sourceColor = parseColorValue(color, appearance)
  const bgColor = tupleToColor(backgroundColor)
  const colorScales = getAppearanceScales(appearance)
  const result = getScaleFromColor(sourceColor, colorScales, bgColor)
  return result.map(tupleFromColor)
}

/**
 * 解析颜色并生成 12 步色阶，同时执行 step9/step10 校正（与 brand 一致）。
 * 用于 statusColors / customRoles 路径，确保 solid 对比度达标。
 *
 * @param color - 输入颜色值
 * @param appearance - 明暗模式
 * @param backgroundColor - 背景色元组
 * @returns 校正后的色阶 + solid 对比色
 */
export function resolveScaleWithSolid(
  color: ColorValue,
  appearance: Appearance,
  backgroundColor: OklchTuple,
): { scale: OklchTuple[]; contrast: OklchTuple } {
  const sourceColor = parseColorValue(color, appearance)
  const bgColor = tupleToColor(backgroundColor)
  const colorScales = getAppearanceScales(appearance)
  const scale = getScaleFromColor(sourceColor, colorScales, bgColor)
  const [, contrast] = applySolidCorrection(scale, sourceColor)
  return {
    scale: scale.map(tupleFromColor),
    contrast: tupleFromColor(contrast),
  }
}

export function tintScale(
  neutralScale: OklchTuple[],
  brandScale: OklchTuple[],
  strength: number = DEFAULT_TINT_STRENGTH,
): OklchTuple[] {
  const s = Math.max(0, Math.min(1, strength))
  return neutralScale.map((n, i) => {
    const b = brandScale[i] ?? brandScale[brandScale.length - 1] ?? n
    return [n[0] + (b[0] - n[0]) * s, n[1] + (b[1] - n[1]) * s, n[2] + (b[2] - n[2]) * s] as OklchTuple
  })
}

export function computeTextColor(bgTuple: OklchTuple): OklchTuple {
  const bg = tupleToColor(bgTuple)
  const result = getTextColor(bg)
  return tupleFromColor(result)
}
