import { describe, expect, it } from 'vitest'

import { snakeCase } from './snake-case.ts'

describe('snakeCase - 基础转换', () => {
  it('camelCase / PascalCase 转 snake_case', () => {
    expect(snakeCase('backgroundColor')).toBe('background_color')
    expect(snakeCase('BackgroundColor')).toBe('background_color')
    expect(snakeCase('userCard')).toBe('user_card')
  })

  it('连续大写与缩写整体小写', () => {
    expect(snakeCase('HTTPResponse')).toBe('http_response')
    expect(snakeCase('parseURL')).toBe('parse_url')
  })

  it('已分隔输入归一化', () => {
    expect(snakeCase('some-text')).toBe('some_text')
    expect(snakeCase('some text')).toBe('some_text')
    expect(snakeCase('already_snake')).toBe('already_snake')
  })

  it('含数字', () => {
    expect(snakeCase('step12Value')).toBe('step_12_value')
  })
})

describe('snakeCase - Unicode 与 Emoji', () => {
  it('Emoji 前缀按原样保留', () => {
    expect(snakeCase('🚀RocketLaunch')).toBe('🚀_rocket_launch')
  })

  it('组合 Emoji 不拆散', () => {
    expect(snakeCase('👨‍👩‍👧FamilyPhoto')).toBe('👨‍👩‍👧_family_photo')
  })
})

describe('snakeCase - 边界', () => {
  it('空串返回空串', () => {
    expect(snakeCase('')).toBe('')
  })

  it('仅分隔符返回空串', () => {
    expect(snakeCase('__--  ')).toBe('')
  })
})
