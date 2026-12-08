/**
 * 将数值四舍五入到指定精度。
 *
 * - `precision` 为保留的小数位数，默认为 `0`；
 * - 负数 `precision` 表示向整数位（十、百…）取整；
 * - 非有限值（`NaN`/`Infinity`）原样返回，不做校验也不抛错（与 `clamp` 一致的宽松风格）。
 *
 * @param value - 需要四舍五入的数值。
 * @param precision - 保留的小数位数，默认为 `0`。
 * @returns 四舍五入后的数值。
 *
 * @example
 * round(3.14159, 2) // 3.14
 * round(1.005, 2) // 1.01（EPSILON 修正浮点误差）
 * round(1234, -2) // 1200
 * round(NaN, 2) // NaN
 */
export function round(value: number, precision = 0): number {
  const factor = 10 ** precision
  return Math.round((value + Number.EPSILON) * factor) / factor
}
