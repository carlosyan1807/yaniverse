/**
 * 检查值是否为 `number` 类型。
 *
 * 默认情况下 `NaN` 不被视为有效数字；若需同时排除 `Infinity` 和 `-Infinity`，
 * 可将 `checkInfinity` 设为 `true`。
 *
 * @param value - 待检查的值。
 * @param checkInfinity - 是否要求有限数字，默认为 `false`。
 * @returns 若值为有效数字则返回 `true`，否则返回 `false`。
 *
 * @example
 * isNumber(42) // true
 * isNumber(NaN) // false
 * isNumber(Infinity) // true
 * isNumber(Infinity, true) // false
 */
export function isNumber(value: unknown, checkInfinity = false): value is number {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return false
  }

  if (checkInfinity && !Number.isFinite(value)) {
    return false
  }

  return true
}
