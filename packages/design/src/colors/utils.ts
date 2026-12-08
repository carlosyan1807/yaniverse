/**
 * 颜色工具函数 & colorjs.io 集中 re-export。
 *
 * 统一颜色库入口，避免其他模块直接依赖 colorjs.io。
 * 同时集中注册所需颜色空间（仅需注册一次）。
 */

import {
  ColorSpace,
  contrastAPCA,
  contrastWCAG21,
  deltaEOK,
  getLuminance,
  mix,
  OKLCH,
  parse,
  sRGB,
  to,
} from 'colorjs.io/fn'

ColorSpace.register(sRGB)
ColorSpace.register(OKLCH)

export { contrastAPCA, contrastWCAG21, deltaEOK, getLuminance, mix, OKLCH, parse, to }

/**
 * camelCase → kebab-case（覆盖语义键场景，不含 Unicode 分词）。
 *
 * @param input - camelCase 字符串
 * @returns kebab-case 字符串
 *
 * @example
 * kebab('textMuted')
 * // => 'text-muted'
 */
export function kebab(input: string): string {
  return input.replace(/[A-Z]/g, (ch) => `-${ch.toLowerCase()}`)
}

/**
 * OKLCH 元组的精度参数。
 * L 用 0-1 范围输出为百分比、C 使用 0-1 原值、H 使用角度值。
 *
 * 生成期数据建议 4 位保真，CSS 输出建议 2 位省字节。
 */
export interface OklchFormatOptions {
  /** L 通道小数位数（L 被乘以 100 输出为百分比） */
  lPrecision: number
  /** C 通道小数位数 */
  cPrecision: number
  /** H 通道小数位数 */
  hPrecision: number
}

/**
 * CSS 输出默认精度：L 两位百分比 / C 四位 / H 两位。
 */
export const CSS_OKLCH_FORMAT: OklchFormatOptions = {
  lPrecision: 2,
  cPrecision: 4,
  hPrecision: 2,
}

/** 归一化 OKLCH 通道值：非有限值的归为 0 */
function normalize(c: number | null | undefined): number {
  return c == null || !Number.isFinite(c) ? 0 : c
}

/**
 * 将 OKLCH 三元组格式化为 CSS 字符串 `oklch(L% C H)`。
 *
 * 与原 `toOklchString` 行为一致：NaN / null hue 归为 0。
 *
 * @param tuple - OKLCH 元组 [L, C, H]，L/C 范围 0-1，H 为角度
 * @param opts - 各通道小数位数；默认用 CSS_OKLCH_FORMAT
 * @returns 形如 `oklch(54.18% 0.1789 288.1)` 的字符串
 *
 * @example
 * formatOklch([0.5418, 0.1789, 288.1])
 * // => 'oklch(54.18% 0.1789 288.1)'
 */
export function formatOklch(
  tuple: readonly [number, number, number],
  opts: OklchFormatOptions = CSS_OKLCH_FORMAT,
): string {
  const l = normalize(tuple[0])
  const c = normalize(tuple[1])
  const h = normalize(tuple[2])
  const lStr = (l * 100).toFixed(opts.lPrecision)
  const cStr = c.toFixed(opts.cPrecision)
  const hStr = String(Number(h.toFixed(opts.hPrecision)))
  return `oklch(${lStr}% ${cStr} ${hStr})`
}

/**
 * 将 OKLCH 三元组 + alpha 格式化为 CSS 字符串 `oklch(L% C H / A)`。
 *
 * @param tuple - OKLCH 元组 [L, C, H]，L/C 范围 0-1，H 为角度
 * @param alpha - 透明度 0-1
 * @param opts - 各通道小数位数；默认用 CSS_OKLCH_FORMAT
 * @returns 形如 `oklch(54.18% 0.1789 288.1 / 0.12)` 的字符串
 *
 * @example
 * formatOklchAlpha([0.5418, 0.1789, 288.1], 0.12)
 * // => 'oklch(54.18% 0.1789 288.1 / 0.12)'
 */
export function formatOklchAlpha(
  tuple: readonly [number, number, number],
  alpha: number,
  opts: OklchFormatOptions = CSS_OKLCH_FORMAT,
): string {
  const l = normalize(tuple[0])
  const c = normalize(tuple[1])
  const h = normalize(tuple[2])
  const lStr = (l * 100).toFixed(opts.lPrecision)
  const cStr = c.toFixed(opts.cPrecision)
  const hStr = String(Number(h.toFixed(opts.hPrecision)))
  const aStr = String(Number(alpha.toFixed(2)))
  return `oklch(${lStr}% ${cStr} ${hStr} / ${aStr})`
}

/**
 * APCA 对比度（封装层，隔离底层色算库）。
 *
 * @param fg - 前景色（任意 CSS 颜色字符串）
 * @param bg - 背景色（任意 CSS 颜色字符串）
 * @returns APCA 对比度值（正数表示深底浅字，负数表示浅底深字）
 *
 * @example
 * checkContrastAPCA('#000000', '#ffffff')
 * // => ≈ 106
 */
export function checkContrastAPCA(fg: string, bg: string): number {
  return contrastAPCA(parse(fg), parse(bg))
}

/**
 * WCAG 2.1 对比度（封装层，隔离底层色算库）。
 *
 * @param fg - 前景色（任意 CSS 颜色字符串）
 * @param bg - 背景色（任意 CSS 颜色字符串）
 * @returns WCAG 2.1 对比度比值（1-21）
 *
 * @example
 * checkContrastWCAG21('#000000', '#ffffff')
 * // => 21
 */
export function checkContrastWCAG21(fg: string, bg: string): number {
  return contrastWCAG21(parse(fg), parse(bg))
}
