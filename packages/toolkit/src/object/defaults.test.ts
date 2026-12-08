import { describe, expect, it } from 'vitest'

import { defaults } from './defaults.ts'
import { defaultsDeep } from './defaults-deep.ts'

describe('defaults', () => {
  it('填充缺失键，null 视为缺失', () => {
    const target: Record<string, unknown> = { a: 1, b: null }
    defaults(target, { a: 9, b: 2, c: 3 })
    expect(target).toEqual({ a: 1, b: 2, c: 3 })
  })

  it('保留已有有效值', () => {
    const target = { a: 1 }
    defaults(target, { a: 9 })
    expect(target).toEqual({ a: 1 })
  })
})

describe('defaultsDeep', () => {
  it('全深填充默认值', () => {
    const target: Record<string, unknown> = { a: { x: 1, y: null } }
    defaultsDeep(target, { a: { y: 2, z: 3 } })
    expect(target).toEqual({ a: { x: 1, y: 2, z: 3 } })
  })

  it('数组整体填充而非合并', () => {
    const target: Record<string, unknown> = { list: null }
    defaultsDeep(target, { list: [1, 2] })
    expect(target).toEqual({ list: [1, 2] })
  })
})
