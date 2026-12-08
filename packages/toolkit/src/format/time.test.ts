import { describe, expect, it } from 'vitest'

import { formatAbsoluteTime, formatRelativeTime } from './time.ts'

/** 2026-09-07 14:30:00（东八区） */
const NOON = Date.UTC(2026, 8, 7, 6, 30, 0)
/** 2026-09-07 00:00:00（东八区，午夜回绕回归） */
const MIDNIGHT = Date.UTC(2026, 8, 6, 16, 0, 0)

describe('formatAbsoluteTime', () => {
  it('默认东八区输出定长模板', () => {
    expect(formatAbsoluteTime(NOON)).toBe('2026-09-07 14:30')
  })

  it('withSeconds 追加秒', () => {
    expect(formatAbsoluteTime(NOON, { withSeconds: true })).toBe('2026-09-07 14:30:00')
  })

  it('午夜不输出 24 时', () => {
    expect(formatAbsoluteTime(MIDNIGHT)).toBe('2026-09-07 00:00')
  })

  it('timeZone 可覆写', () => {
    expect(formatAbsoluteTime(NOON, { timeZone: 'America/New_York' })).toBe('2026-09-07 02:30')
  })

  it('接受 Date/ISO 字串，非法返回 undefined', () => {
    expect(formatAbsoluteTime(new Date(NOON))).toBe('2026-09-07 14:30')
    expect(formatAbsoluteTime('2026-09-07T14:30:00+08:00')).toBe('2026-09-07 14:30')
    expect(formatAbsoluteTime(Number.NaN)).toBeUndefined()
    expect(formatAbsoluteTime(new Date(Number.NaN))).toBeUndefined()
    expect(formatAbsoluteTime('garbage')).toBeUndefined()
  })
})

describe('formatRelativeTime', () => {
  const now = Date.UTC(2026, 8, 7, 12, 0, 0)

  it('中文小时前', () => {
    expect(formatRelativeTime(now - 3 * 3600_000, { locale: 'zh-CN', now })).toBe('3小时前')
  })

  it('numeric auto 昨天', () => {
    expect(formatRelativeTime(now - 26 * 3600_000, { locale: 'zh-CN', now })).toBe('昨天')
  })

  it('未来英文', () => {
    expect(formatRelativeTime(now + 2 * 86_400_000, { locale: 'en-US', now })).toBe('in 2 days')
  })

  it('非法返回 undefined', () => {
    expect(formatRelativeTime('garbage', { now })).toBeUndefined()
  })
})
