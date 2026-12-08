import { isNotNil } from './is-not-nil.ts'

/**
 * 判断值是否不是 `null` 或 `undefined`。
 *
 * 与 {@link isNotNil} 的运行时行为一致，仅类型签名与
 * TypeScript 内置 {@link NonNullable} 保持一致。
 */
export function isNonNullable<T>(value: T): value is NonNullable<T> {
  return isNotNil(value)
}
