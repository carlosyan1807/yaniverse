import { isUndefined } from '../predicate/is-undefined.ts'

/**
 * 生成一个介于指定范围内的随机浮点数。
 *
 * @param max - 随机数的上界（不包含）。
 * @returns 介于 0（包含）和 `max`（不包含）之间的随机浮点数。
 * @throws 若 `max` 小于 0 则抛出错误。
 *
 * @example
 * randomNumber(10) // 如 7.123
 */
export function randomNumber(max: number): number

/**
 * 生成一个介于指定范围内的随机浮点数。
 *
 * @param min - 随机数的下界（包含）。
 * @param max - 随机数的上界（不包含）。
 * @returns 介于 `min`（包含）和 `max`（不包含）之间的随机浮点数。
 * @throws 若 `max` 小于 `min` 则抛出错误。
 *
 * @example
 * randomNumber(5, 15) // 如 8.567
 */
export function randomNumber(min: number, max: number): number

export function randomNumber(minOrMax: number, max?: number) {
  const min = isUndefined(max) ? 0 : minOrMax
  const upper = isUndefined(max) ? minOrMax : max

  if (upper < min) {
    throw new Error('[randomNumber] 最大值不能小于最小值。')
  }

  return Math.random() * (upper - min) + min
}
