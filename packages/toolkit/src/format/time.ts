/**
 * 时间格式化纯函数（管理后台表格时间列的唯一事实源）。
 *
 * - 绝对时间固定输出 `yyyy-MM-dd HH:mm`（`withSeconds` 时追加 `:ss`），
 *   经 `formatToParts` 组装——不随运行 locale 改变字段顺序，CI/服务端/浏览器一致；
 * - 相对时间走 `Intl.RelativeTimeFormat`（中英文由调用方 `locale` 决定）；
 * - 非法输入（`NaN` / `Invalid Date` / 不可解析字串）一律返回 `undefined`，
 *   由调用方渲染占位（TimeCell 用 `—`）。
 */

export const DEFAULT_TIME_ZONE = 'Asia/Shanghai'

/** 时间输入：毫秒时间戳（`Date.now()` 口径）/`Date`/可解析字串。秒级数字请自行 `* 1000`。 */
export type TimeValue = Date | number | string

/**
 * 时间输入归一化为毫秒时间戳。
 *
 * @param value - 时间输入
 * @returns 毫秒时间戳；非法返回 `undefined`
 */
function toEpochMs(value: TimeValue): number | undefined {
  const ms = value instanceof Date ? value.getTime() : typeof value === 'number' ? value : Date.parse(value)
  return Number.isFinite(ms) ? ms : undefined
}

export interface FormatAbsoluteTimeOptions {
  /** IANA 时区（展示口径），默认东八区。 */
  timeZone?: string
  /** 是否追加秒，默认否。 */
  withSeconds?: boolean
}

/**
 * 格式化绝对时间（`2026-09-07 14:30`）。
 *
 * 部件经 `en-US` 取数（ASCII 数字稳定）+ 目标时区换算后按固定模板组装；
 * 午夜 `hour: '24'` 的 ICU 方言回绕为 `00`。
 *
 * @param value - 时间输入
 * @param options - 时区/秒开关
 * @returns 定长字串；非法输入返回 `undefined`
 */
export function formatAbsoluteTime(value: TimeValue, options?: FormatAbsoluteTimeOptions): string | undefined {
  const ms = toEpochMs(value)
  if (ms === undefined) return undefined
  const { timeZone = DEFAULT_TIME_ZONE, withSeconds = false } = options ?? {}
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    ...(withSeconds ? { second: '2-digit' } : {}),
    hour12: false,
  }).formatToParts(ms)
  const pick = (type: Intl.DateTimeFormatPartTypes): string => parts.find((part) => part.type === type)?.value ?? ''
  const hour = pick('hour') === '24' ? '00' : pick('hour')
  const base = `${pick('year')}-${pick('month')}-${pick('day')} ${hour}:${pick('minute')}`
  return withSeconds ? `${base}:${pick('second')}` : base
}

export interface FormatRelativeTimeOptions {
  /** BCP 47（如 `zh-CN`/`en-US`）；缺席走运行时默认。 */
  locale?: string
  /** 当前时刻（毫秒），默认 `Date.now()`；测试注入固定值。 */
  now?: number
}

type RelativeUnit = 'second' | 'minute' | 'hour' | 'day' | 'month' | 'year'

/**
 * 按差值绝对量级选单位（45s / 45m / 22h / 30d / 12mo 逐级进位）。
 */
function pickRelativeUnit(absSeconds: number): { value: number; unit: RelativeUnit } {
  const sign = absSeconds < 0 ? 1 : -1
  const abs = Math.abs(absSeconds)
  if (abs < 45) return { value: sign * Math.round(abs), unit: 'second' }
  const minutes = abs / 60
  if (minutes < 45) return { value: sign * Math.round(minutes), unit: 'minute' }
  const hours = minutes / 60
  if (hours < 22) return { value: sign * Math.round(hours), unit: 'hour' }
  const days = hours / 24
  if (days < 30) return { value: sign * Math.round(days), unit: 'day' }
  const months = days / 30
  if (months < 12) return { value: sign * Math.round(months), unit: 'month' }
  return { value: sign * Math.round(months / 12), unit: 'year' }
}

/**
 * 格式化相对时间（`3小时前` / `昨天` / `in 2 days`，`numeric: 'auto'`）。
 *
 * @param value - 时间输入
 * @param options - locale 与可注入时钟
 * @returns 相对文案；非法输入返回 `undefined`
 */
export function formatRelativeTime(value: TimeValue, options?: FormatRelativeTimeOptions): string | undefined {
  const ms = toEpochMs(value)
  if (ms === undefined) return undefined
  const { locale, now = Date.now() } = options ?? {}
  const { value: amount, unit } = pickRelativeUnit((now - ms) / 1000)
  return new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }).format(amount, unit)
}
