/**
 * 通过 `Object.prototype.toString` 检测值的内部类型标签是否匹配指定标签。
 *
 * @param value - 待检测的值。
 * @param type - 期望的类型标签，如 `'Date'`、`'RegExp'`、`'Map'` 等。
 * @returns 若值的 `[[Class]]` 与 `type` 匹配则返回 `true`，否则返回 `false`。
 *
 * @example
 * isTypeOfTag(new Date(), 'Date') // true
 * isTypeOfTag(/abc/, 'RegExp') // true
 * isTypeOfTag(null, 'Null') // true
 * isTypeOfTag(undefined, 'Undefined') // true
 */
export function isTypeOfTag(value: unknown, type: string) {
  return Object.prototype.toString.call(value) === `[object ${type}]`
}
