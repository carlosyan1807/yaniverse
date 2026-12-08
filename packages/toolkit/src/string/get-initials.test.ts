import { describe, expect, it } from 'vitest'

import { getInitials } from './get-initials.ts'

describe('getInitials - 拉丁名', () => {
  it('取首段与末段的首字母', () => {
    expect(getInitials('John Doe')).toBe('JD')
    expect(getInitials('John Ronald Doe')).toBe('JD')
  })

  it('单段取单个字母', () => {
    expect(getInitials('John')).toBe('J')
  })

  it('分隔符形态（下划线 / 点 / 连字符 / 斜杠）与空白等价', () => {
    expect(getInitials('john_doe')).toBe('JD')
    expect(getInitials('john.doe')).toBe('JD')
    expect(getInitials('john-doe')).toBe('JD')
    expect(getInitials('john/doe')).toBe('JD')
  })

  it('uppercase=false 保留原始大小写', () => {
    expect(getInitials('john doe', { uppercase: false })).toBe('jd')
  })

  it('separator 分隔各项', () => {
    expect(getInitials('John Doe', { separator: '.' })).toBe('J.D')
    expect(getInitials('john doe', { separator: '.', uppercase: false })).toBe('j.d')
  })
})

describe('getInitials - CJK 与混合', () => {
  it('中文名单段取首字', () => {
    expect(getInitials('张伟')).toBe('张')
    expect(getInitials('王小明的名字')).toBe('王')
  })

  it('中文名不被拆成多段（无空格即单段）', () => {
    expect(getInitials('欧阳修')).toBe('欧')
  })

  it('CJK 与拉丁混合：首段 + 末段', () => {
    expect(getInitials('张伟 John')).toBe('张J')
    expect(getInitials('John 张伟')).toBe('J张')
  })

  it('uppercase 对 CJK 是 no-op', () => {
    expect(getInitials('张伟', { uppercase: true })).toBe(getInitials('张伟', { uppercase: false }))
  })
})

describe('getInitials - Emoji 与组合字素', () => {
  it('emoji 默认参与', () => {
    expect(getInitials('🚀 Rocket')).toBe('🚀R')
    expect(getInitials('🌟')).toBe('🌟')
  })

  it('includeEmoji=false 过滤 emoji 项', () => {
    expect(getInitials('🚀 Rocket', { includeEmoji: false })).toBe('R')
    expect(getInitials('🌟', { includeEmoji: false })).toBe('')
    expect(getInitials('🌟', { includeEmoji: false, fallback: '?' })).toBe('')
  })

  it('国旗（区域指示符）不被拆散且参与', () => {
    expect(getInitials('🇨🇳 团队')).toBe('🇨🇳团')
  })

  it('ZWJ 组合 emoji 作为整体', () => {
    expect(getInitials('👨‍👩‍👧 Family')).toBe('👨‍👩‍👧F')
  })

  it('变音组合符不被拆散（分解形式原样保留重音）', () => {
    // 输入 'e' + U+0301 是一个字素簇：toUpperCase 后为 'E' + U+0301，
    // 与 NFC 形式 'É'(U+00C9) 视觉等值；本函数不做 NFC 归一化，忠实输入形式
    expect(getInitials('e\u0301mile Zola')).toBe('E\u0301Z')
    expect(getInitials('e\u0301mile Zola', { uppercase: false })).toBe('e\u0301Z') // 不转大写 ≠ 转小写，末段 Z 原样保留
    expect(getInitials('Émile Zola')).toBe('ÉZ')
  })
})

describe('getInitials - maxLength 与回退', () => {
  it('maxLength 按项数截断', () => {
    expect(getInitials('John Ronald Doe', { maxLength: 1 })).toBe('J')
    expect(getInitials('John Ronald Doe', { maxLength: 2 })).toBe('JD')
    expect(getInitials('张伟', { maxLength: 1 })).toBe('张')
    expect(getInitials('John Doe', { maxLength: 0 })).toBe('')
  })

  it('无效输入回退 fallback（默认空串）', () => {
    expect(getInitials('')).toBe('')
    expect(getInitials('   ')).toBe('')
    expect(getInitials('__--')).toBe('')
    expect(getInitials(null)).toBe('')
    expect(getInitials(undefined)).toBe('')
  })

  it('自定义 fallback', () => {
    expect(getInitials('', { fallback: 'N/A' })).toBe('N/A')
    expect(getInitials(null, { fallback: 'N/A' })).toBe('N/A')
    expect(getInitials('. - _ /', { fallback: '·' })).toBe('·')
  })
})
