import { isFunction } from './is-function.ts'
import { isNotNil } from './is-not-nil.ts'

/**
 * 检查值是否具有 Promise 行为（鸭子类型判断）。
 *
 * 判断逻辑：
 * 1. 值不能为 `null` 或 `undefined`（`isNotNil`）
 * 2. 值必须是对象或函数类型（Promise/A+ 规范要求 thenable 为对象或函数）
 * 3. 值必须具有 `then` 方法
 *
 * @remarks
 * 采用 **鸭子类型（duck typing）** 策略，在一些情况下并不严谨。
 * - 如果一个值非空且具有 `then` 方法，就认为它是 PromiseLike。
 * - `instanceof Promise` 在跨环境(iframe/web workers等)情况下不可靠。
 * - 不检查`catch`和`finally`，并非规范范畴，
 *   它们是 ECMAScript2015(ES6) 引入Promise规范时的扩展和实现。
 *
 * @see [鸭子类型(duck typing)](https://en.wikipedia.org/wiki/Duck_typing)
 * @see [Promises/A+规范](https://github.com/promises-aplus/promises-spec)
 * @see [MDN: Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)
 *
 * @typeParam T - Promise 成功值的类型，默认为 `unknown`。
 * @param value - 待检查的值。
 * @returns 若值为 PromiseLike 则返回 `true`，否则返回 `false`。
 *
 * @example
 * isPromiseLike(Promise.resolve(42)) // true
 * isPromiseLike({ then: () => {} }) // true（鸭子类型）
 * isPromiseLike(42) // false
 * isPromiseLike(null) // false
 */
export function isPromiseLike<T>(value: unknown): value is PromiseLike<T> {
  // biome-ignore lint/suspicious/noExplicitAny: 需要访问 unknown 值的 `.then` 属性
  return isNotNil(value) && (typeof value === 'object' || isFunction(value)) && isFunction((value as any).then)
}
