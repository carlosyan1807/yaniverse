import { describe, expect, it } from 'vitest'

import { kebabCase } from './kebab-case.ts'

describe('kebabCase - camelCase / PascalCase', () => {
  it('camelCase 转 kebab-case', () => {
    expect(kebabCase('surfaceMuted')).toBe('surface-muted')
    expect(kebabCase('textDim')).toBe('text-dim')
    expect(kebabCase('primaryHover')).toBe('primary-hover')
  })

  it('PascalCase 转 kebab-case', () => {
    expect(kebabCase('BackgroundColor')).toBe('background-color')
    expect(kebabCase('UserCard')).toBe('user-card')
  })
})

describe('kebabCase - 连续大写与缩写', () => {
  it('连续大写后跟小写按词段切分', () => {
    expect(kebabCase('HTTPResponse')).toBe('http-response')
    expect(kebabCase('parseURL')).toBe('parse-url')
  })

  it('纯大写', () => {
    expect(kebabCase('HTTP')).toBe('http')
  })
})

describe('kebabCase - 已分隔或边界输入', () => {
  it('已为 kebab-case 保持原样', () => {
    expect(kebabCase('already-kebab')).toBe('already-kebab')
  })

  it('含空格 / 下划线 / 连字符归一化', () => {
    expect(kebabCase('some text')).toBe('some-text')
    expect(kebabCase('some_text')).toBe('some-text')
    expect(kebabCase('some-text')).toBe('some-text')
  })

  it('含数字', () => {
    expect(kebabCase('step12Value')).toBe('step-12-value')
  })
})

describe('kebabCase - Unicode 与 Emoji', () => {
  it('Emoji 前缀按原样保留', () => {
    expect(kebabCase('🚀RocketLaunch')).toBe('🚀-rocket-launch')
  })

  it('组合 Emoji（ZWJ 序列）不拆散', () => {
    // 👨‍👩‍👧 为 ZWJ 组合家庭 emoji
    expect(kebabCase('👨‍👩‍👧FamilyPhoto')).toBe('👨‍👩‍👧-family-photo')
  })

  it('非 ASCII 字母（带重音）按 Unicode 大小写处理', () => {
    expect(kebabCase('caféBonjour')).toBe('café-bonjour')
  })

  it('CJK 原样保留（无大小写可转，而非丢空）', () => {
    expect(kebabCase('背景色')).toBe('背景色')
    expect(kebabCase('背景色 Test')).toBe('背景色-test')
  })
})

describe('kebabCase - 边界', () => {
  it('空串返回空串', () => {
    expect(kebabCase('')).toBe('')
  })

  it('仅分隔符返回空串', () => {
    expect(kebabCase('__--  ')).toBe('')
  })
})
