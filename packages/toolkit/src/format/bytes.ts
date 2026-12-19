import { isNegativeInteger } from '../predicate/is-negative-integer.ts'
import { isNumber } from '../predicate/is-number.ts'

/** decimal 单位表（基于 1000 进制）。 */
const BYTE_UNITS_DECIMAL = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'] as const

/** binary 单位表（基于 1024 进制）。 */
const BYTE_UNITS_BINARY = ['B', 'KiB', 'MiB', 'GiB', 'TiB', 'PiB', 'EiB', 'ZiB', 'YiB'] as const

/** 单位系统类型。 */
type UnitSystem = 'binary' | 'decimal'

/** binary 单位联合类型。 */
type BinaryUnits = (typeof BYTE_UNITS_BINARY)[number]

/** decimal 单位联合类型。 */
type DecimalUnits = (typeof BYTE_UNITS_DECIMAL)[number]

/**
 * formatBytes 格式化行为的选项。
 *
 * @typeParam U - 单位系统，`'binary'` 或 `'decimal'`，决定 `unit` 的可用取值。
 */
export interface FormatBytesOptions<U extends 'binary' | 'decimal' = 'decimal'> {
  /**
   * 小数精度。
   * 允许非整数或负数，内部会自动向下取整并过滤负值（回退默认 2）。
   * 仅在 `output: 'string'`（默认）时生效。
   * @defaultValue `2`
   */
  precision?: number
  /**
   * 指定使用的单位系统。
   * - `'binary'`: 使用 1024 计算（1 KiB = 1024 bytes）。
   * - `'decimal'`: 使用 1000 计算（1 KB = 1000 bytes）。
   * @defaultValue `'decimal'`
   */
  unitSystem?: U
  /**
   * 指定输出的单位。
   * 未指定时自动选择最合适的单位。
   */
  unit?: U extends 'binary' ? BinaryUnits : DecimalUnits
  /**
   * 当输入非有限数字时的回退字符串。
   * 仅在 `invalidBehavior` 为 `'fallback'` 时生效。
   * @defaultValue `''`
   */
  fallback?: string
  /**
   * 输入非法（非有限数字）时的处理策略。
   *
   * - `'fallback'`: 返回指定的兜底字符串（仅 string 输出生效）。
   * - `'throw'`: 抛出错误，交由调用方处理（适用于需要严格校验的场景）。
   * @defaultValue `'fallback'`
   */
  invalidBehavior?: 'fallback' | 'throw'
  /**
   * 自定义最终字符串的拼接方式。
   * 默认返回 `${value} ${unit}`。可用于接入 `Intl.NumberFormat` 实现本地化。
   * @param parts - 包含已格式化数值（含符号）与单位的对象。
   * @returns 最终展示字符串。
   * @defaultValue `` (p) => `${p.value} ${p.unit}` ``
   */
  template?: (parts: { value: string; unit: string }) => string
  /**
   * 输出形态。
   * - `'string'`: 返回格式化字符串（默认）。
   * - `'object'`: 返回结构化 {@link FormatBytesResult}（value 为未 toFixed 的 number）。
   * @defaultValue `'string'`
   */
  output?: 'string' | 'object'
}

/**
 * formatBytes 在 `output: 'object'` 时返回的结构化结果。
 */
export interface FormatBytesResult {
  /** 已按单位换算、未做 `toFixed` 的数值（正负已合并入 value）。 */
  value: number
  /** 选中的单位字符串。 */
  unit: string
  /** 符号，`'-'` 表示负数，否则为空串。 */
  sign: '' | '-'
}

/**
 * 在指定单位表中查找单位的下标，未找到时回退到 0（即 `'B'`）。
 *
 * @param units - 单位表（只读字符串元组）。
 * @param unit - 目标单位，可能不属于当前单位表。
 * @returns 单位下标，未命中时返回 0。
 */
function getUnitIndex(units: readonly string[], unit: string | undefined): number {
  if (unit == null) return 0
  const index = units.indexOf(unit)
  return index === -1 ? 0 : index
}

/**
 * 计算字节数对应的数值、单位下标与符号，供 formatBytes 共用。
 *
 * @param value - 原始字节数（已确认是有限数字）。
 * @param options - 格式化选项。
 * @returns 换算后的数值（绝对值）、单位下标、是否为负、解析出的单位系统。
 */
function computeBytes<U extends UnitSystem>(
  value: number,
  options: FormatBytesOptions<U>,
): { adjustedValue: number; unitIndex: number; isNegative: boolean; resolvedSystem: UnitSystem } {
  const { unitSystem, unit } = options

  // 指定 unit 但未显式指定 unitSystem 时，根据 unit 所属表反推单位，
  // 确保类型层 `unit` 与 `unitSystem` 的联动在运行时生效。
  const isBinaryUnit = unit != null && (BYTE_UNITS_BINARY as readonly string[]).includes(unit)
  const resolvedSystem: UnitSystem = unit != null ? (isBinaryUnit ? 'binary' : 'decimal') : (unitSystem ?? 'decimal')

  const isNegative = value < 0
  const absValue = Math.abs(value)
  const units = resolvedSystem === 'binary' ? BYTE_UNITS_BINARY : BYTE_UNITS_DECIMAL
  const factor = resolvedSystem === 'binary' ? 1024 : 1000

  if (unit) {
    const unitIndex = getUnitIndex(units, unit)
    return { adjustedValue: absValue / factor ** unitIndex, unitIndex, isNegative, resolvedSystem }
  }

  let index = 0
  let adjustedValue = absValue
  while (adjustedValue >= factor && index < units.length - 1) {
    adjustedValue /= factor
    index++
  }
  return { adjustedValue, unitIndex: index, isNegative, resolvedSystem }
}

/**
 * 格式化字节数为可读字符串，或返回结构化数值（通过 `output` 选项切换）。
 *
 * 支持自动选择单位、手动指定单位、二进制/十进制系统切换，
 * 通过 `template` 自定义本地化拼接，以及通过 `output: 'object'` 获取原始数值。
 *
 * @param value - 要格式化的字节数（数字类型）。
 * @param options - {@link FormatBytesOptions}。
 * @returns 默认返回格式化字符串；`output: 'object'` 时返回 {@link FormatBytesResult}。
 * @throws 当 `invalidBehavior` 为 `'throw'` 且输入非有限数字时抛出错误。
 *
 * @example
 * ```ts
 * formatBytes(1024) // '1.02 KB'（decimal 默认）
 * formatBytes(1024, { unitSystem: 'binary' }) // '1.00 KiB'
 * formatBytes(12345678, { unit: 'MB' }) // '12.35 MB'
 * formatBytes(-2048, { unitSystem: 'binary', precision: 1 }) // '-2.0 KiB'
 * formatBytes(NaN, { fallback: '-' }) // '-'
 * formatBytes(0) // '0.00 B'（行为统一）
 * formatBytes(1234567, { template: ({ value, unit }) => `${value}·${unit}` }) // '1.23·MB'
 * formatBytes(12345678, { unit: 'MB', output: 'object' }) // { value: 12.345678, unit: 'MB', sign: '' }
 * ```
 */
export function formatBytes(
  value: number,
  options: FormatBytesOptions<'binary' | 'decimal'> & { output: 'object' },
): FormatBytesResult
export function formatBytes(value: number, options?: FormatBytesOptions<'decimal'>): string
export function formatBytes(value: number, options?: FormatBytesOptions<'binary'>): string
export function formatBytes(
  value: number,
  options: FormatBytesOptions<'binary' | 'decimal'> & { output?: 'string' | 'object' } = {},
): string | FormatBytesResult {
  const {
    precision,
    fallback = '',
    invalidBehavior = 'fallback',
    template = (parts) => `${parts.value} ${parts.unit}`,
    output = 'string',
  } = options

  if (!isNumber(value, true)) {
    if (invalidBehavior === 'throw') {
      throw new Error(`[formatBytes] 输入必须为有限数字，收到: ${String(value)}`)
    }
    if (output === 'object') {
      return { value: 0, unit: BYTE_UNITS_DECIMAL[0], sign: '' }
    }
    return fallback
  }

  const { adjustedValue, unitIndex, isNegative, resolvedSystem } = computeBytes(value, options)
  const units = resolvedSystem === 'binary' ? BYTE_UNITS_BINARY : BYTE_UNITS_DECIMAL
  const resolvedUnit = units[unitIndex] ?? units[0]

  if (output === 'object') {
    return {
      value: isNegative ? -adjustedValue : adjustedValue,
      unit: resolvedUnit,
      sign: isNegative ? '-' : '',
    }
  }

  const digits = precision != null && !isNegativeInteger(precision) ? Math.floor(precision) : 2
  const sign = isNegative ? '-' : ''

  return template({ value: `${sign}${adjustedValue.toFixed(digits)}`, unit: resolvedUnit })
}
