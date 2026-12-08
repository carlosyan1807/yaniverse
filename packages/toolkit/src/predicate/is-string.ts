/**
 * 检查值是否为字符串。
 *
 * 默认仅匹配原始 `string` 类型；若需同时匹配 `String` 对象包装类型，
 * 可将 `checkStringObject` 设为 `true`。
 *
 * @param value - 待检查的值。
 * @param checkStringObject - 是否同时匹配 `String` 对象包装类型，默认为 `false`。
 * @returns 若值为字符串则返回 `true`，否则返回 `false`。
 *
 * @example
 * isString('hello') // true
 * isString(new String('hello')) // false
 * isString(new String('hello'), true) // true
 * isString(42) // false
 */
export function isString(value: unknown, checkStringObject = false): value is string {
  if (typeof value === 'string') {
    return true
  }

  if (checkStringObject && value instanceof String) {
    return true
  }

  return false
}
