import { isUndefined } from '../predicate/is-undefined.ts'

/**
 * 计算 `value` 在区间 `[min, max]` 中的百分比（线性映射）。
 *
 * - 双参形式：`percentage(value, max)` 等价于区间 `[0, max]`；
 * - 结果不 clamp：越界时返回真实比值（如 `percentage(150, 0, 100)` → `150`）；
 * - 不做校验也不抛错：`max === min` 时除零得 `NaN`/`Infinity`，调用方须保证 `max > min`。
 *
 * 进度条等「0–100 限幅」场景请自行组合 [`clamp`](./clamp.ts)：`clamp(percentage(value, max), 0, 100)`。
 *
 * @param value - 要计算百分比的数值。
 * @param max - 双参时为区间上界（下界默认 `0`）。
 * @returns 计算后的百分比值。
 *
 * @example
 * percentage(50, 200) // 25
 * percentage(100, 100) // 100
 */
export function percentage(value: number, max: number): number
/**
 * 计算 `value` 在区间 `[min, max]` 中的百分比（线性映射）。
 *
 * @param value - 要计算百分比的数值。
 * @param min - 区间下界。
 * @param max - 区间上界。
 * @returns 计算后的百分比值。
 *
 * @example
 * percentage(75, 50, 100) // 50
 * percentage(150, 0, 100) // 150（越界不 clamp）
 */
export function percentage(value: number, min: number, max: number): number

export function percentage(value: number, min: number, max?: number): number {
  if (isUndefined(max)) {
    max = min
    min = 0
  }
  return ((value - min) / (max - min)) * 100
}
