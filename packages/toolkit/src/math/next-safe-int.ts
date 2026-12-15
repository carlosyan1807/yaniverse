import { isPositiveInteger } from '../predicate/is-positive-integer.ts'

/**
 * 生成下一个安全正整数，越过 `Number.MAX_SAFE_INTEGER` 时回到 `0`。
 *
 * 给「需要一个进程内单调递增的序号」的场景用（DOM id、动画序列、分页游标）。
 * 到达上限后回绕，避免浮点精度丢失后出现重复值。
 *
 * @param current - 当前的整数，默认为 `0`。必须是非负的安全整数。
 * @returns `current + 1`；当 `current` 为 `Number.MAX_SAFE_INTEGER` 时返回 `0`。
 * @throws 当 `current` 不是非负整数时抛出。
 *
 * @example
 * nextSafeInt() // 1
 * nextSafeInt(5) // 6
 * nextSafeInt(Number.MAX_SAFE_INTEGER) // 0
 */
export function nextSafeInt(current = 0): number {
  if (!isPositiveInteger(current, true)) {
    throw new Error(
      `[nextSafeInt] 参数无效：current 必须是非负整数，收到 ${String(current)}（类型：${typeof current}）`,
    )
  }
  // 模数是 MAX + 1 而不是 MAX：取模 MAX 会把 MAX 本身从值域里排除
  // （`MAX % MAX` 得 0），有效范围退化成 [0, MAX-1]。
  // MAX + 1 即 2^53，仍是可精确表示的整数，回绕点落在这里才对。
  return (current + 1) % (Number.MAX_SAFE_INTEGER + 1)
}
