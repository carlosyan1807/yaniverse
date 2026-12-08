import { describe, expect, it } from 'vitest'

import { camelCase } from './camel-case.ts'

describe('camelCase - 分隔式输入', () => {
  it('kebab-case / snake_case 转 camelCase', () => {
    expect(camelCase('background-color')).toBe('backgroundColor')
    expect(camelCase('background_color')).toBe('backgroundColor')
    expect(camelCase('some text')).toBe('someText')
  })

  it('PascalCase 首词转小写', () => {
    expect(camelCase('BackgroundColor')).toBe('backgroundColor')
    expect(camelCase('UserCard')).toBe('userCard')
  })
})

describe('camelCase - 连续大写与缩写', () => {
  it('缩写首字母大写、其余小写', () => {
    expect(camelCase('HTTPResponse')).toBe('httpResponse')
    expect(camelCase('parseURL')).toBe('parseUrl')
  })

  it('纯大写', () => {
    expect(camelCase('HTTP')).toBe('http')
  })
})

describe('camelCase - 含数字', () => {
  it('数字作为独立词段', () => {
    expect(camelCase('step-12-value')).toBe('step12Value')
  })
})

describe('camelCase - Unicode 与 Emoji', () => {
  it('Emoji 前缀作为首词段保持原样，后续词首字母大写', () => {
    expect(camelCase('🚀RocketLaunch')).toBe('🚀RocketLaunch')
  })

  it('组合 Emoji 不拆散', () => {
    expect(camelCase('👨‍👩‍👧FamilyPhoto')).toBe('👨‍👩‍👧FamilyPhoto')
  })

  it('CJK 原样保留（无大小写可转，而非丢空）', () => {
    expect(camelCase('背景色')).toBe('背景色')
    expect(camelCase('背景色 test')).toBe('背景色Test')
  })
})

describe('camelCase - 边界', () => {
  it('空串返回空串', () => {
    expect(camelCase('')).toBe('')
  })

  it('仅分隔符返回空串', () => {
    expect(camelCase('__--  ')).toBe('')
  })
})
