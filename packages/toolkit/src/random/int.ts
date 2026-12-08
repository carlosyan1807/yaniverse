import { isUndefined } from '../predicate/is-undefined.ts'

/**
 * 生成一个介于指定范围内的随机整数。
 *
 * 区间语义为「下界包含、上界不包含」（与 {@link randomNumber} 保持一致），
 * 结果经 `Math.floor` 截断为整数。
 *
 * @param max - 随机数的上界（不包含）。
 * @returns 介于 0（包含）和 `max`（不包含）之间的随机整数。
 * @throws 若 `max` 小于 0 则抛出错误。
 *
 * @example
 * randomInt(10) // 如 7
 */
export function randomInt(max: number): number

/**
 * 生成一个介于指定范围内的随机整数。
 *
 * @param min - 随机数的下界（包含）。
 * @param max - 随机数的上界（不包含）。
 * @returns 介于 `min`（包含）和 `max`（不包含）之间的随机整数。
 * @throws 若 `max` 小于 `min` 则抛出错误。
 *
 * @example
 * randomInt(5, 15) // 如 8
 */
export function randomInt(min: number, max: number): number

export function randomInt(minOrMax: number, max?: number) {
  const min = isUndefined(max) ? 0 : minOrMax
  const upper = isUndefined(max) ? minOrMax : max

  if (upper < min) {
    throw new Error('[randomInt] 最大值不能小于最小值。')
  }

  return Math.floor(Math.random() * (upper - min)) + min
}
