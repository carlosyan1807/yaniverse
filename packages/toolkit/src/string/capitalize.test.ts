import { describe, expect, it } from 'vitest'

import { capitalize } from './capitalize.ts'

describe('capitalize - 基础转换（lodash 风格）', () => {
  it('首字母小写 → 大写，其余小写', () => {
    expect(capitalize('hello')).toBe('Hello')
    expect(capitalize('helloWorld')).toBe('Helloworld')
  })

  it('全大写 → 仅首字母大写，其余小写', () => {
    expect(capitalize('hELLO')).toBe('Hello')
    expect(capitalize('HTTP')).toBe('Http')
  })

  it('已首字母大写 → 仅其余转小写', () => {
    expect(capitalize('HelloWorld')).toBe('Helloworld')
  })
})

describe('capitalize - 不按词段处理', () => {
  it('多词字符串整体仅首字符大写、其余小写', () => {
    expect(capitalize('the QUICK brown FOX')).toBe('The quick brown fox')
  })
})

describe('capitalize - Unicode 与 Emoji', () => {
  it('Emoji 首字符保持原样，其余小写', () => {
    expect(capitalize('🚀rocket')).toBe('🚀rocket')
  })

  it('非 ASCII 首字母按 Unicode 大小写', () => {
    expect(capitalize('café')).toBe('Café')
  })
})

describe('capitalize - 边界', () => {
  it('空串返回空串', () => {
    expect(capitalize('')).toBe('')
  })

  it('单字符', () => {
    expect(capitalize('a')).toBe('A')
    expect(capitalize('A')).toBe('A')
  })
})
