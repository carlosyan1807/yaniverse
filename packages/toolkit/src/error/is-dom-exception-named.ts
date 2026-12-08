/**
 * 判断值是否为 `name` 匹配的 `DOMException` 实例。
 *
 * 跨来源的错误判定应优先用本函数而非 `instanceof`：
 * 平台 API（`fetch` / `AbortSignal` / Storage 等）抛出的是原生 `DOMException`，
 * 不是本包语义错误类的实例，`instanceof AbortError` 会漏判。
 *
 * @param value - 待判断的值。
 * @param name - 期望的 `DOMException.name`（如 `'AbortError'`、`'QuotaExceededError'`）。
 * @returns 若值为 `DOMException` 实例且 `name` 精确匹配则返回 `true`。
 *
 * @example
 * ```ts
 * isDOMExceptionNamed(new AbortError(), 'AbortError') // true
 * isDOMExceptionNamed(new DOMException('m', 'AbortError'), 'AbortError') // true（平台原生亦命中）
 * isDOMExceptionNamed(new Error('AbortError'), 'AbortError') // false
 * ```
 */
export function isDOMExceptionNamed(value: unknown, name: string): value is DOMException {
  return value instanceof DOMException && value.name === name
}
