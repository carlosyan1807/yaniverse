import { describe, expect, it } from 'vitest'

import { splitWords } from './words.ts'

describe('splitWords - 基础分词', () => {
  it('camelCase / PascalCase', () => {
    expect(splitWords('backgroundColor')).toEqual(['background', 'Color'])
    expect(splitWords('BackgroundColor')).toEqual(['Background', 'Color'])
  })

  it('连续大写缩写整体切出', () => {
    expect(splitWords('HTTPResponse')).toEqual(['HTTP', 'Response'])
    expect(splitWords('parseURL')).toEqual(['parse', 'URL'])
    expect(splitWords('HTTP')).toEqual(['HTTP'])
  })

  it('分隔符归一化（空格/连字符/下划线/点/反斜杠）', () => {
    expect(splitWords('some text')).toEqual(['some', 'text'])
    expect(splitWords('some-text')).toEqual(['some', 'text'])
    expect(splitWords('some_text')).toEqual(['some', 'text'])
    expect(splitWords('some.text')).toEqual(['some', 'text'])
    expect(splitWords('some\\text')).toEqual(['some', 'text'])
  })

  it('数字作为独立词段', () => {
    expect(splitWords('step12Value')).toEqual(['step', '12', 'Value'])
  })
})

describe('splitWords - Unicode 与 Emoji', () => {
  it('Emoji 作为独立词段', () => {
    expect(splitWords('🚀RocketLaunch')).toEqual(['🚀', 'Rocket', 'Launch'])
  })

  it('组合 Emoji（ZWJ 序列）作为整体词段', () => {
    expect(splitWords('👨‍👩‍👧FamilyPhoto')).toEqual(['👨‍👩‍👧', 'Family', 'Photo'])
  })

  it('非 ASCII 字母保留 Unicode 大小写', () => {
    expect(splitWords('caféBonjour')).toEqual(['café', 'Bonjour'])
  })

  it('拖尾孤立 ZWJ 被吸收进 Emoji 词段，不截断', () => {
    expect(splitWords('👨\u200Dabc')).toEqual(['👨\u200D', 'abc'])
  })

  it('孤立连接符（不在图形字符后）不进入 Emoji 分支', () => {
    // 孤立 \u200D 前后是字母，应被跳过，字母正常成词
    expect(splitWords('a\u200Db')).toEqual(['a', 'b'])
  })

  it('无大小写字母（CJK / 假名）整段成词', () => {
    expect(splitWords('背景色')).toEqual(['背景色'])
    expect(splitWords('中文 test')).toEqual(['中文', 'test'])
    expect(splitWords('中文Test')).toEqual(['中文', 'Test'])
    expect(splitWords('かな漢字')).toEqual(['かな漢字'])
  })
})

describe('splitWords - 边界', () => {
  it('空串返回空数组', () => {
    expect(splitWords('')).toEqual([])
  })

  it('仅分隔符返回空数组', () => {
    expect(splitWords('__--  ')).toEqual([])
  })
})
