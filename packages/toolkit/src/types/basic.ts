/**
 * 表示所有数字类型，包括 `number` 和 `bigint`。
 */
export type Numeric = number | bigint

/**
 * 表示空值类型，即 `null` 或 `undefined`。
 */
export type Nullish = null | undefined

/**
 * 从类型 `T` 中排除 {@link Nullish}，返回不含空值的联合类型。
 *
 * @typeParam T - 原始类型。
 * @example
 * type Result = NotNullish<string | null | undefined> // string
 */
export type NotNullish<T> = Exclude<T, Nullish>

/**
 * 使类型 `T` 可空，即追加 {@link Nullish}。
 *
 * @typeParam T - 原始类型。
 * @example
 * type Result = OptionalNullish<string> // string | null | undefined
 */
export type OptionalNullish<T> = T | Nullish

/**
 * 使类型 `T` 可选，即追加 `undefined`。
 *
 * @typeParam T - 任意类型。
 * @example
 * type Result = Optional<string> // string | undefined
 */
export type Optional<T> = T | undefined

/**
 * 使类型 `T` 可空，即追加 `null`。
 *
 * @typeParam T - 任意类型。
 * @example
 * type Result = Nullable<string> // string | null
 */
export type Nullable<T> = T | null

/**
 * 表示所有原始类型。
 *
 * 包括 `number`、`bigint`、`null`、`undefined`、`string`、`boolean`、`symbol`。
 */
export type Primitive = Numeric | Nullish | string | boolean | symbol

/**
 * 从类型 `T` 中排除所有 {@link Primitive}，返回不含原始类型的联合类型。
 *
 * @typeParam T - 原始类型。
 * @example
 * type Result = NotPrimitive<object | string> // object
 */
export type NotPrimitive<T> = Exclude<T, Primitive>

/**
 * 表示所有假值类型。
 *
 * 包括 `false`、`0`、`0n`、`''`、`null`、`undefined`。
 */
export type Falsy = false | 0 | 0n | '' | null | undefined

/**
 * 从类型 `T` 中排除所有 {@link Falsy}，返回不含假值的联合类型。
 *
 * @typeParam T - 原始类型。
 * @example
 * type Result = NotFalsy<string | null | undefined> // string
 */
export type NotFalsy<T> = Exclude<T, Falsy>
