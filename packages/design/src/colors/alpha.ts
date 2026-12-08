/**
 * Alpha 透明色计算。
 *
 * 算法基于 Radix Colors，在 sRGB 整数空间工作：
 * 给定目标色 + 背景色，反推 [R, G, B, A] 使浏览器 sRGB 叠加后精确还原目标色。
 * 含逐通道舍入校正（匹配浏览器 blend 行为）。
 */

import { tupleToColor } from './scale-engine.ts'
import type { OklchTuple } from './types.ts'
import { to } from './utils.ts'

/** Alpha 色计算结果 */
export interface AlphaColor {
  tuple: OklchTuple
  alpha: number
}

/**
 * 浏览器实际叠加透明 RGB 的舍入方式（经验发现）：
 * 分别对 foreground * alpha 和 background * (1 - alpha) 取整后相加，
 * 而非对整体结果取整。
 */
function blendAlpha(foreground: number, alpha: number, background: number, round = true): number {
  if (round) {
    return Math.round(background * (1 - alpha)) + Math.round(foreground * alpha)
  }
  return background * (1 - alpha) + foreground * alpha
}

/**
 * 核心算法：在 sRGB 整数空间反推 alpha 色。
 *
 * target = background * (1 - alpha) + foreground * alpha
 * alpha = (target - background) / (foreground - background)
 *
 * @param targetRgb - 目标色 sRGB 坐标（0-1）
 * @param backgroundRgb - 背景色 sRGB 坐标（0-1）
 * @param rgbPrecision - RGB 精度（sRGB 为 255）
 * @param alphaPrecision - Alpha 精度（sRGB 为 255，P3 为 1000）
 * @param targetAlpha - 可选强制 alpha 值
 * @returns [R, G, B, A]（0-1 范围）
 */
function getAlphaColor(
  targetRgb: number[],
  backgroundRgb: number[],
  rgbPrecision: number,
  alphaPrecision: number,
  targetAlpha?: number,
): readonly [number, number, number, number] {
  const [tr, tg, tb] = targetRgb.map((c) => Math.round(c * rgbPrecision))
  const [br, bg, bb] = backgroundRgb.map((c) => Math.round(c * rgbPrecision))

  if (
    tr === undefined ||
    tg === undefined ||
    tb === undefined ||
    br === undefined ||
    bg === undefined ||
    bb === undefined
  ) {
    throw Error('Color is undefined')
  }

  let desiredRgb = 0
  if (tr > br) {
    desiredRgb = rgbPrecision
  } else if (tg > bg) {
    desiredRgb = rgbPrecision
  } else if (tb > bb) {
    desiredRgb = rgbPrecision
  }

  const alphaR = (tr - br) / (desiredRgb - br)
  const alphaG = (tg - bg) / (desiredRgb - bg)
  const alphaB = (tb - bb) / (desiredRgb - bb)

  const isPureGray = [alphaR, alphaG, alphaB].every((alpha) => alpha === alphaR)

  if (!targetAlpha && isPureGray) {
    const V = desiredRgb / rgbPrecision
    return [V, V, V, alphaR] as const
  }

  const clampRgb = (n: number) => (Number.isNaN(n) ? 0 : Math.min(rgbPrecision, Math.max(0, n)))
  const clampA = (n: number) => (Number.isNaN(n) ? 0 : Math.min(alphaPrecision, Math.max(0, n)))
  const maxAlpha = targetAlpha ?? Math.max(alphaR, alphaG, alphaB)

  const A = clampA(Math.ceil(maxAlpha * alphaPrecision)) / alphaPrecision
  let R = clampRgb(((br * (1 - A) - tr) / A) * -1)
  let G = clampRgb(((bg * (1 - A) - tg) / A) * -1)
  let B = clampRgb(((bb * (1 - A) - tb) / A) * -1)

  R = Math.ceil(R)
  G = Math.ceil(G)
  B = Math.ceil(B)

  const blendedR = blendAlpha(R, A, br)
  const blendedG = blendAlpha(G, A, bg)
  const blendedB = blendAlpha(B, A, bb)

  if (desiredRgb === 0) {
    if (tr <= br && tr !== blendedR) {
      R = tr > blendedR ? R + 1 : R - 1
    }
    if (tg <= bg && tg !== blendedG) {
      G = tg > blendedG ? G + 1 : G - 1
    }
    if (tb <= bb && tb !== blendedB) {
      B = tb > blendedB ? B + 1 : B - 1
    }
  }

  if (desiredRgb === rgbPrecision) {
    if (tr >= br && tr !== blendedR) {
      R = tr > blendedR ? R + 1 : R - 1
    }
    if (tg >= bg && tg !== blendedG) {
      G = tg > blendedG ? G + 1 : G - 1
    }
    if (tb >= bb && tb !== blendedB) {
      B = tb > blendedB ? B + 1 : B - 1
    }
  }

  R = R / rgbPrecision
  G = G / rgbPrecision
  B = B / rgbPrecision

  return [R, G, B, A] as const
}

/**
 * 计算目标色在指定背景上的 alpha 透明变体。
 *
 * 返回的 oklch 元组 + alpha 值组合后，在背景上叠加可精确还原目标色。
 *
 * @param target - 目标色 OKLCH 元组
 * @param background - 背景色 OKLCH 元组
 * @param targetAlpha - 可选强制 alpha 值（不传则自动计算最佳值）
 * @returns AlphaColor（oklch 元组 + alpha）
 *
 * @example
 * computeAlphaColor([0.5418, 0.1789, 288.1], [1, 0, 0])
 * // => { tuple: [0.54xx, 0.17xx, 288.xx], alpha: 0.12 }
 */
export function computeAlphaColor(target: OklchTuple, background: OklchTuple, targetAlpha?: number): AlphaColor {
  const targetSrgb = to(tupleToColor(target), 'srgb')
  const bgSrgb = to(tupleToColor(background), 'srgb')

  const targetCoords = [...targetSrgb.coords].map((c) => (c == null || !Number.isFinite(c) ? 0 : c))
  const bgCoords = [...bgSrgb.coords].map((c) => (c == null || !Number.isFinite(c) ? 0 : c))

  const [r, g, b, a] = getAlphaColor(targetCoords, bgCoords, 255, 255, targetAlpha)

  const srgbColor = { space: targetSrgb.space, coords: [r, g, b] as [number, number, number], alpha: 1 }
  const oklchResult = to(srgbColor, 'oklch')

  const l = oklchResult.coords[0]
  const c = oklchResult.coords[1]
  const h = oklchResult.coords[2]

  return {
    tuple: [
      l != null && Number.isFinite(l) ? l : 0,
      c != null && Number.isFinite(c) ? c : 0,
      h != null && Number.isFinite(h) ? h : 0,
    ],
    alpha: a,
  }
}
