import { describe, expect, it } from 'vitest'

import { computeScrollDirection } from './get-scroll-direction.ts'

describe('computeScrollDirection', () => {
  it('初始 null + deltaY=0 保持 null', () => {
    expect(computeScrollDirection(null, 0)).toBeNull()
  })

  it('deltaY>0 朝下', () => {
    expect(computeScrollDirection(null, 1)).toBe('down')
    expect(computeScrollDirection(null, 100)).toBe('down')
    expect(computeScrollDirection('up', 0.5)).toBe('down')
  })

  it('deltaY<0 朝上', () => {
    expect(computeScrollDirection(null, -1)).toBe('up')
    expect(computeScrollDirection(null, -100)).toBe('up')
    expect(computeScrollDirection('down', -0.5)).toBe('up')
  })

  it('deltaY=0 保持上次方向（不归零）', () => {
    expect(computeScrollDirection('up', 0)).toBe('up')
    expect(computeScrollDirection('down', 0)).toBe('down')
  })

  it('符号翻转立即判定（阈值 0）', () => {
    expect(computeScrollDirection('down', -1)).toBe('up')
    expect(computeScrollDirection('up', 1)).toBe('down')
  })

  it('浮点极小值仍参与判定', () => {
    expect(computeScrollDirection('up', Number.EPSILON)).toBe('down')
    expect(computeScrollDirection('down', -Number.EPSILON)).toBe('up')
  })
})
