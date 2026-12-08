import { isUndefined } from '../predicate/is-undefined.ts'

/**
 * 将数值限制在指定范围内。
 *
 * - 当只提供 `max` 时，确保返回值不超过 `max`；
 * - 当同时提供 `min` 和 `max` 时，确保返回值介于 `min`（包含）和 `max`（包含）之间。
 *
 * @param value - 需要限制的数值。
 * @param max - 上界。
 * @returns 不超过 `max` 的数值。
 *
 * @example
 * clamp(15, 10) // 10
 * clamp(5, 10) // 5
 */
export function clamp(value: number, max: number): number

/**
 * 将数值限制在指定范围内。
 *
 * @param value - 需要限制的数值。
 * @param min - 下界。
 * @param max - 上界。
 * @returns 介于 `min`（包含）和 `max`（包含）之间的数值。
 *
 * @example
 * clamp(15, 0, 10) // 10
 * clamp(3, 5, 10) // 5
 * clamp(7, 0, 10) // 7
 */
export function clamp(value: number, min: number, max: number): number

export function clamp(value: number, minOrMax: number, max?: number) {
  if (isUndefined(max)) {
    return Math.min(value, minOrMax)
  }

  return Math.min(Math.max(value, minOrMax), max)
}
