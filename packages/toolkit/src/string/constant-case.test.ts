import { describe, expect, it } from 'vitest'

import { constantCase } from './constant-case.ts'

describe('constantCase - 基础转换', () => {
  it('camelCase / PascalCase 转 CONSTANT_CASE', () => {
    expect(constantCase('backgroundColor')).toBe('BACKGROUND_COLOR')
    expect(constantCase('BackgroundColor')).toBe('BACKGROUND_COLOR')
    expect(constantCase('userCard')).toBe('USER_CARD')
  })

  it('连续大写与缩写整体大写', () => {
    expect(constantCase('HTTPResponse')).toBe('HTTP_RESPONSE')
    expect(constantCase('parseURL')).toBe('PARSE_URL')
  })

  it('已分隔输入归一化', () => {
    expect(constantCase('some-text')).toBe('SOME_TEXT')
    expect(constantCase('some text')).toBe('SOME_TEXT')
    expect(constantCase('already_snake')).toBe('ALREADY_SNAKE')
  })

  it('含数字', () => {
    expect(constantCase('step12Value')).toBe('STEP_12_VALUE')
  })
})

describe('constantCase - Unicode 与 Emoji', () => {
  it('Emoji 前缀按原样保留', () => {
    expect(constantCase('🚀RocketLaunch')).toBe('🚀_ROCKET_LAUNCH')
  })

  it('组合 Emoji 不拆散', () => {
    expect(constantCase('👨‍👩‍👧FamilyPhoto')).toBe('👨‍👩‍👧_FAMILY_PHOTO')
  })
})

describe('constantCase - 边界', () => {
  it('空串返回空串', () => {
    expect(constantCase('')).toBe('')
  })

  it('仅分隔符返回空串', () => {
    expect(constantCase('__--  ')).toBe('')
  })
})
