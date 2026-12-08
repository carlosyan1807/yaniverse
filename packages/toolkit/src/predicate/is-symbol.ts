/**
 * 检查值是否为 `symbol` 类型。
 *
 * @param value - 待检查的值。
 * @returns 若值为 `symbol` 则返回 `true`，否则返回 `false`。
 *
 * @example
 * isSymbol(Symbol('test')) // true
 * isSymbol(Symbol.iterator) // true
 * isSymbol('symbol') // false
 */
export function isSymbol(value: unknown): value is symbol {
  return typeof value === 'symbol'
}
