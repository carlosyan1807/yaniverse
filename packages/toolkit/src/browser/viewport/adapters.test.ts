import { afterEach, describe, expect, it, vi } from 'vitest'

import {
  getDpr,
  getOrientation,
  getOrientationAngle,
  getViewportHeight,
  getViewportWidth,
  getVisibility,
  getVisualViewportOffsetX,
  getVisualViewportOffsetY,
  getVisualViewportScale,
  getWindowScrollX,
  getWindowScrollY,
  viewportAdapters,
} from './adapters.ts'

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('viewport adapters - SSR / 非浏览器环境默认值', () => {
  it('window 缺席：滚动坐标与视口尺寸返回 0', () => {
    expect(getWindowScrollX()).toBe(0)
    expect(getWindowScrollY()).toBe(0)
    expect(getViewportWidth()).toBe(0)
    expect(getViewportHeight()).toBe(0)
  })

  it('visualViewport 缺席：偏移 0、缩放 1', () => {
    expect(getVisualViewportOffsetX()).toBe(0)
    expect(getVisualViewportOffsetY()).toBe(0)
    expect(getVisualViewportScale()).toBe(1)
  })

  it('dpr 默认 1、方向默认 portrait、角度 0、可见性默认 hidden', () => {
    expect(getDpr()).toBe(1)
    expect(getOrientation()).toBe('portrait')
    expect(getOrientationAngle()).toBe(0)
    expect(getVisibility()).toBe('hidden')
  })
})

describe('viewport adapters - 读取宿主值', () => {
  it('window 字段映射（scrollX/scrollY/innerWidth/innerHeight/devicePixelRatio）', () => {
    vi.stubGlobal('window', {
      scrollX: 12,
      scrollY: 34,
      innerWidth: 800,
      innerHeight: 600,
      devicePixelRatio: 2,
    })

    expect(getWindowScrollX()).toBe(12)
    expect(getWindowScrollY()).toBe(34)
    expect(getViewportWidth()).toBe(800)
    expect(getViewportHeight()).toBe(600)
    expect(getDpr()).toBe(2)
  })

  it('visualViewport 优先于 window（移动端真实可见区）', () => {
    vi.stubGlobal('window', { innerWidth: 800, innerHeight: 600 })
    vi.stubGlobal('visualViewport', { width: 400, height: 300, offsetLeft: 5, offsetTop: 6, scale: 2 })

    expect(getViewportWidth()).toBe(400)
    expect(getViewportHeight()).toBe(300)
    expect(getVisualViewportOffsetX()).toBe(5)
    expect(getVisualViewportOffsetY()).toBe(6)
    expect(getVisualViewportScale()).toBe(2)
  })

  it('visualViewport 尺寸为 0 时回退 window 尺寸', () => {
    vi.stubGlobal('window', { innerWidth: 800, innerHeight: 600 })
    vi.stubGlobal('visualViewport', { width: 0, height: 0 })

    expect(getViewportWidth()).toBe(800)
    expect(getViewportHeight()).toBe(600)
  })

  it('screen.orientation.type 折叠方向（portrait-* → portrait，其余 → landscape）', () => {
    vi.stubGlobal('screen', { orientation: { type: 'landscape-primary', angle: 90 } })
    expect(getOrientation()).toBe('landscape')
    expect(getOrientationAngle()).toBe(90)

    vi.stubGlobal('screen', { orientation: { type: 'portrait-secondary', angle: 180 } })
    expect(getOrientation()).toBe('portrait')
    expect(getOrientationAngle()).toBe(180)
  })

  it('无 screen.orientation 时经 matchMedia 探测', () => {
    vi.stubGlobal('window', { matchMedia: (query: string) => ({ matches: query === '(orientation: portrait)' }) })
    expect(getOrientation()).toBe('portrait')

    vi.stubGlobal('window', { matchMedia: () => ({ matches: false }) })
    expect(getOrientation()).toBe('landscape')
  })

  it('document.visibilityState 折叠为二元', () => {
    vi.stubGlobal('document', { visibilityState: 'visible' })
    expect(getVisibility()).toBe('visible')

    vi.stubGlobal('document', { visibilityState: 'hidden' })
    expect(getVisibility()).toBe('hidden')
  })
})

describe('viewportAdapters 聚合对象', () => {
  it('包含全部 adapter 函数（emitter 单测的替换入口，漏项即测试盲区）', () => {
    expect(Object.keys(viewportAdapters).sort()).toEqual([
      'getDpr',
      'getOrientation',
      'getOrientationAngle',
      'getViewportHeight',
      'getViewportWidth',
      'getVisibility',
      'getVisualViewportOffsetX',
      'getVisualViewportOffsetY',
      'getVisualViewportScale',
      'getWindowScrollX',
      'getWindowScrollY',
    ])
  })
})
