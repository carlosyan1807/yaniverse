import { describe, expect, it } from 'vitest'

import { computeRadialSize, playRadial } from '../effects/radial.ts'

describe('computeRadialSize', () => {
  it('中心原点：直径 = 对角线 × coverScale', () => {
    // 200×40：对角线 ≈ 203.96
    const diagonal = Math.hypot(200, 40)
    expect(computeRadialSize({ x: 100, y: 20 }, 200, 40, 1)).toBeCloseTo(diagonal, 10)
    expect(computeRadialSize({ x: 100, y: 20 }, 200, 40, 2)).toBeCloseTo(diagonal * 2, 10)
  })

  it('角落原点：半径即整条对角线（直径 = 2 倍对角线）；偏左点击层更大', () => {
    const diagonal = Math.hypot(200, 40)
    expect(computeRadialSize({ x: 0, y: 0 }, 200, 40, 1)).toBeCloseTo(diagonal * 2, 10)
    // 偏左点击：到右下角更远，层更大
    expect(computeRadialSize({ x: 10, y: 20 }, 200, 40, 1)).toBeGreaterThan(diagonal)
  })
})

describe('playRadial', () => {
  /** 无 DOM 环境的 layer 替身：playRadial 只碰 style + animate?，够测 */
  function fakeLayer(animate?: (keyframes: Keyframe[], options: KeyframeAnimationOptions) => void) {
    return { style: {}, ...(animate ? { animate } : {}) } as unknown as HTMLElement
  }

  it('几何落行内样式（圆心对准原点）；无 WAAPI 时跳过动画不抛错', () => {
    const layer = fakeLayer()
    playRadial(layer, {
      origin: { x: 100, y: 20 },
      width: 200,
      height: 40,
      duration: 250,
      easing: 'linear',
      coverScale: 1,
    })
    const size = Math.hypot(200, 40)
    expect(layer.style.left).toBe(`${100 - size / 2}px`)
    expect(layer.style.top).toBe(`${20 - size / 2}px`)
    expect(layer.style.width).toBe(`${size}px`)
    expect(layer.style.height).toBe(`${size}px`)
  })

  it('有 WAAPI 时播向心迁移（原点→中心 scale 0→1，fill forwards）', () => {
    let got: { keyframes: Keyframe[]; options: KeyframeAnimationOptions } | undefined
    const layer = fakeLayer((keyframes, options) => {
      got = { keyframes, options }
    })
    playRadial(layer, {
      origin: { x: 10, y: 20 },
      width: 200,
      height: 40,
      duration: 250,
      easing: 'linear',
      coverScale: 1,
    })
    expect(got?.keyframes).toEqual([
      { transform: 'translate(0px, 0px) scale(0)' },
      { transform: 'translate(90px, 0px) scale(1)' },
    ])
    expect(got?.options).toMatchObject({ duration: 250, easing: 'linear', fill: 'forwards' })
  })
})
