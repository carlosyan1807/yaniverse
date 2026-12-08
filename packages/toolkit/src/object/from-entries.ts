/**
 * `Object.fromEntries` 的定型版：键取并集、值取并集（与 `entries` 配对，
 * 完成 entries → 变换 → fromEntries 的往返；原生版本键值全 widen）。
 *
 * 逐键精确（一键一值型）是调用方的事——本函数只保证并集精度，
 * 需要逐键精度时调用方以映射类型承接。
 *
 * 接受任意 `Iterable`（`Map`、生成器、`entries()` 的结果都能直接传入），
 * 键可为 `symbol` / `number`（与原生 `Object.fromEntries` 一致）。
 *
 * @typeParam E - 键值对元素类型（可以是元组联合，如 `entries()` 的返回）。
 * @param entries - 键值对的可迭代对象。
 * @returns 以首元为键、次元为值的对象。
 *
 * @example
 * const obj = fromEntries([
 *   ['a', 1],
 *   ['b', 'x'],
 * ] as const)
 * // 类型为 Record<'a' | 'b', 1 | 'x'>
 */
export function fromEntries<E extends readonly [PropertyKey, unknown]>(entries: Iterable<E>): Record<E[0], E[1]> {
  return Object.fromEntries(entries) as Record<E[0], E[1]>
}
