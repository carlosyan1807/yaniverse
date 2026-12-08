import { describe, expect, it } from 'vitest'

import { pascalCase } from './pascal-case.ts'

describe('pascalCase - 分隔式输入', () => {
  it('kebab-case / snake_case 转 PascalCase', () => {
    expect(pascalCase('background-color')).toBe('BackgroundColor')
    expect(pascalCase('background_color')).toBe('BackgroundColor')
    expect(pascalCase('some text')).toBe('SomeText')
  })

  it('camelCase 首字母大写', () => {
    expect(pascalCase('backgroundColor')).toBe('BackgroundColor')
    expect(pascalCase('userCard')).toBe('UserCard')
  })
})

describe('pascalCase - 连续大写与缩写', () => {
  it('缩写首字母大写、其余小写', () => {
    expect(pascalCase('HTTPResponse')).toBe('HttpResponse')
    expect(pascalCase('parseURL')).toBe('ParseUrl')
  })

  it('纯大写', () => {
    expect(pascalCase('HTTP')).toBe('Http')
  })
})

describe('pascalCase - 含数字', () => {
  it('数字作为独立词段', () => {
    expect(pascalCase('step-12-value')).toBe('Step12Value')
  })
})

describe('pascalCase - Unicode 与 Emoji', () => {
  it('Emoji 前缀保留并大写后续词首字母', () => {
    expect(pascalCase('🚀rocketLaunch')).toBe('🚀RocketLaunch')
  })

  it('组合 Emoji 不拆散', () => {
    expect(pascalCase('👨‍👩‍👧familyPhoto')).toBe('👨‍👩‍👧FamilyPhoto')
  })
})

describe('pascalCase - 边界', () => {
  it('空串返回空串', () => {
    expect(pascalCase('')).toBe('')
  })

  it('仅分隔符返回空串', () => {
    expect(pascalCase('__--  ')).toBe('')
  })
})
