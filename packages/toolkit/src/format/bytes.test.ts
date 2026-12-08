import { describe, expect, it } from 'vitest'

import { formatBytes } from './bytes.ts'

describe('formatBytes - 基础格式化', () => {
  it('decimal 默认自动选择单位', () => {
    expect(formatBytes(1024)).toBe('1.02 KB')
    expect(formatBytes(0)).toBe('0.00 B')
    expect(formatBytes(999)).toBe('999.00 B')
    expect(formatBytes(12345678)).toBe('12.35 MB')
  })

  it('binary 系统切换', () => {
    expect(formatBytes(1024, { unitSystem: 'binary' })).toBe('1.00 KiB')
    expect(formatBytes(1024 * 1024, { unitSystem: 'binary' })).toBe('1.00 MiB')
  })

  it('手动指定单位', () => {
    expect(formatBytes(12345678, { unit: 'MB' })).toBe('12.35 MB')
    expect(formatBytes(2048, { unitSystem: 'binary', unit: 'KiB' })).toBe('2.00 KiB')
  })

  it('负数处理', () => {
    expect(formatBytes(-2048, { unitSystem: 'binary', precision: 1 })).toBe('-2.0 KiB')
    expect(formatBytes(-1024)).toBe('-1.02 KB')
  })

  it('自定义 precision', () => {
    expect(formatBytes(1500, { precision: 0 })).toBe('2 KB')
    expect(formatBytes(1500, { precision: 4 })).toBe('1.5000 KB')
  })
})

describe('formatBytes - 边界与非法输入', () => {
  it('NaN 默认 fallback 为空格字符串', () => {
    expect(formatBytes(Number.NaN)).toBe('')
  })

  it('NaN 使用指定 fallback', () => {
    expect(formatBytes(Number.NaN, { fallback: '-' })).toBe('-')
  })

  it('Infinity/-Infinity 被 isNumber(value, true) 拦截并 fallback', () => {
    expect(formatBytes(Number.POSITIVE_INFINITY, { fallback: '∞' })).toBe('∞')
    expect(formatBytes(Number.NEGATIVE_INFINITY)).toBe('')
  })

  it('invalidBehavior: throw 时抛出错误', () => {
    expect(() => formatBytes(Number.NaN, { invalidBehavior: 'throw' })).toThrow('[formatBytes]')
    expect(() => formatBytes(Number.POSITIVE_INFINITY, { invalidBehavior: 'throw' })).toThrow('[formatBytes]')
  })

  it('precision 为负数时回退默认 2', () => {
    expect(formatBytes(1500, { precision: -1 })).toBe('1.50 KB')
  })

  it('precision 为非整数时向下取整', () => {
    expect(formatBytes(1500, { precision: 1.9 })).toBe('1.5 KB')
  })
})

describe('formatBytes - 类型推断', () => {
  it('unit: KiB 应可正确推断为 binary 系统', () => {
    // 若类型推断错误，下面这行会在 tsc 阶段报错
    const result: string = formatBytes(2048, { unit: 'KiB' })
    expect(result).toBe('2.00 KiB')
  })
})

describe('formatBytes - template 回调（locale/自定义拼接）', () => {
  it('使用模板自定义分隔符', () => {
    const result = formatBytes(1234567, { template: ({ value, unit }) => `${value}·${unit}` })
    expect(result).toBe('1.23·MB')
  })

  it('通过 Intl.NumberFormat 实现本地化', () => {
    const de = formatBytes(1234567, {
      template: ({ value, unit }) => {
        const num = new Intl.NumberFormat('de-DE').format(Number(value))
        return `${num} ${unit}`
      },
    })
    expect(de).toBe('1,23 MB')
  })

  it('模板可隐藏单位', () => {
    const result = formatBytes(1024, { template: ({ value }) => value })
    expect(result).toBe('1.02')
  })
})

describe('formatBytes - output: object 结构化结果', () => {
  it('返回未格式化的数值与单位', () => {
    const parsed = formatBytes(1024, { output: 'object' })
    expect(parsed).toEqual({ value: 1.024, unit: 'KB', sign: '' })
  })

  it('负数合并 sign 与 value', () => {
    const parsed = formatBytes(-2048, { unitSystem: 'binary', output: 'object' })
    expect(parsed).toEqual({
      value: -2,
      unit: 'KiB',
      sign: '-',
    })
  })

  it('数值为 number 而非 string', () => {
    const parsed = formatBytes(12345678, { unit: 'MB', output: 'object' })
    expect(parsed.value).toBe(12.345678)
    expect(typeof parsed.value).toBe('number')
    expect(parsed.unit).toBe('MB')
  })

  it('非法输入默认返回安全值', () => {
    expect(formatBytes(Number.NaN, { output: 'object' })).toEqual({ value: 0, unit: 'B', sign: '' })
  })

  it('invalidBehavior: throw 时抛出错误', () => {
    expect(() => formatBytes(Number.NaN, { output: 'object', invalidBehavior: 'throw' })).toThrow('[formatBytes]')
  })
})
