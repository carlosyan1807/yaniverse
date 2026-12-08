import type { Primitive } from './basic.ts'

/**
 * 通过将类型 `U` 的所有属性合并到类型 `T` 中，返回一个新的类型。
 * 如果 `T` 和 `U` 中有相同的属性名，则 `U` 的属性会覆盖 `T` 的属性。
 *
 * @typeParam T - 基础类型。
 * @typeParam U - 用于合并的类型。
 * @example
 * type A = { a: number; b: string };
 * type B = { b: number; c: boolean };
 *
 * type C = Assign<A, B>;
 * // C 的类型是 { a: number; b: number; c: boolean }
 */
export type Assign<T, U> = Omit<T, keyof U> & U

/**
 * 递归地将对象类型 `T` 的所有属性变为可选。
 *
 * 对嵌套的对象与数组元素同样递归应用 `Partial`；
 * 函数视为叶子值，原样保留（避免被映射为函数属性表）。
 *
 * @typeParam T - 原始对象类型。
 * @example
 * type R = DeepPartial<{ a: number; b: { c: string } }>
 * // { a?: number; b?: { c?: string } }
 */
export type DeepPartial<T> = T extends Primitive
  ? T
  : T extends (...args: never[]) => unknown
    ? T
    : T extends readonly (infer U)[]
      ? readonly DeepPartial<U>[]
      : T extends object
        ? { [K in keyof T]?: DeepPartial<T[K]> }
        : T

/**
 * 递归地将对象类型 `T` 的所有属性变为只读。
 *
 * 对嵌套的对象与数组元素同样递归应用 `Readonly`。
 *
 * @typeParam T - 原始对象类型。
 * @example
 * type R = DeepReadonly<{ a: number; b: { c: string } }>
 * // { readonly a: number; readonly b: { readonly c: string } }
 */
export type DeepReadonly<T> = T extends Primitive
  ? T
  : T extends readonly (infer U)[]
    ? readonly DeepReadonly<U>[]
    : T extends object
      ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
      : T

/**
 * 递归地将对象类型 `T` 的所有属性变为必填。
 *
 * 对嵌套的对象属性同样递归应用；`-?` 修饰语义会一并移除值的 `undefined`。
 * 数组元素递归，函数与原始类型原样返回。
 *
 * @typeParam T - 原始对象类型。
 * @example
 * type R = DeepRequired<{ a?: string; b?: { c?: number } }>
 * // { a: string; b: { c: number } }
 */
export type DeepRequired<T> = T extends Primitive
  ? T
  : T extends (...args: never[]) => unknown
    ? T
    : T extends readonly (infer U)[]
      ? readonly DeepRequired<U>[]
      : T extends object
        ? { [K in keyof T]-?: DeepRequired<T[K]> }
        : T

/**
 * 递归地移除对象类型 `T` 所有属性值中的 `null` 与 `undefined`。
 *
 * 保留可选性修饰（`?`）——只收窄值域，不改变键的可选性。
 * 数组元素递归，函数与原始类型原样返回。
 *
 * @typeParam T - 原始对象类型。
 * @example
 * type R = DeepNonNullable<{ a?: string | null; b?: { c?: number | undefined } }>
 * // { a?: string; b?: { c?: number } }
 */
export type DeepNonNullable<T> = T extends Primitive
  ? NonNullable<T>
  : T extends (...args: never[]) => unknown
    ? T
    : T extends readonly (infer U)[]
      ? readonly DeepNonNullable<U>[]
      : T extends object
        ? { [K in keyof T]: DeepNonNullable<T[K]> }
        : T

/**
 * 移除对象类型 `T` 所有属性的 `readonly` 修饰。
 *
 * @typeParam T - 原始对象类型。
 * @example
 * type R = Mutable<{ readonly a: number }> // { a: number }
 */
export type Mutable<T> = { -readonly [K in keyof T]: T[K] }

/**
 * 从对象类型 `T` 中挑出值类型为 `V` 的键。
 *
 * @typeParam T - 原始对象类型。
 * @typeParam V - 目标值类型。
 * @example
 * type R = KeysOfType<{ a: number; b: string; c: number }, number> // 'a' | 'c'
 */
export type KeysOfType<T, V> = {
  [K in keyof T]: T[K] extends V ? (V extends T[K] ? K : never) : never
}[keyof T]

/**
 * 将对象类型中的指定属性设置为可选。
 *
 * 与 TypeScript 内置的 `Partial<T>` 不同，该类型只会影响指定的属性，
 * 其余属性仍保持原有的必需性和类型定义。
 *
 * @typeParam T - 原始对象类型
 * @typeParam K - 需要转换为可选属性的键集合
 *
 * @example
 * interface User {
 *   id: string
 *   name: string
 *   age: number
 * }
 *
 * type UserWithOptionalName = OptionalKeys<User, 'name'>
 *
 * // 等价于：
 * // {
 * //   id: string
 * //   name?: string
 * //   age: number
 * // }
 */
export type OptionalKeys<T, K extends keyof T> = Pick<Partial<T>, K> & Omit<T, K>

/**
 * 将对象类型中的指定属性设置为必需。
 *
 * 与 TypeScript 内置的 `Required<T>` 不同，该类型只会影响指定的属性，
 * 其余属性仍保持原有的可选性和类型定义。
 *
 * @typeParam T - 原始对象类型
 * @typeParam K - 需要转换为必需属性的键集合
 *
 * @example
 * interface User {
 *   id: string
 *   name?: string
 *   age?: number
 * }
 *
 * type UserWithRequiredName = RequiredKeys<User, 'name'>
 *
 * // 等价于：
 * // {
 * //   id: string
 * //   name: string
 * //   age?: number
 * // }
 */
export type RequiredKeys<T, K extends keyof T> = Partial<Omit<T, K>> & Required<Pick<T, K>>

/**
 * 将交叉类型（`A & B & C`）展平为单一对象类型。
 *
 * 交叉类型在语义上等价，但编辑器悬停与补全常将联合属性显示为
 * `A & B` 链式形态（可选性/联合值难以一眼看出）；经本类型映射后
 * 展开为扁平结构，改善类型可读性。
 *
 * @typeParam T - 待展平的对象类型。
 *
 * @example
 * ```ts
 * type Props = Simplify<BaseProps & VariantProps & { className?: string }>
 * // 悬停显示为单一对象类型而非交叉链
 * ```
 */
export type Simplify<T> = { [K in keyof T]: T[K] } & {}

/**
 * 以字符串为键的字典类型别名，等价于 `Record<string, V>`。
 *
 * 用于替代散落的 `Record<PropertyKey, unknown>` 写法，提升可读性。
 *
 * @typeParam V - 值的类型，默认为 `unknown`。
 * @example
 * type R = StringRecord<number> // Record<string, number>
 */
export type StringRecord<V = unknown> = Record<string, V>

/**
 * 表示一个不允许包含任何属性的空对象类型。
 *
 * 与 `{}` 不同，`EmptyRecord` 不允许传入任何键值属性，
 * 常用于约束必须为空的配置对象或无参数对象。
 *
 * @example
 * const empty: EmptyRecord = {}
 *
 * // 类型错误：不能包含任何属性
 * const invalid: EmptyRecord = {
 *   foo: 'bar',
 * }
 */
export type EmptyRecord = Record<PropertyKey, never>

/**
 * 以任意合法属性键为键、未知类型为值的字典类型别名。
 *
 * 等价于 `Record<PropertyKey, unknown>`。
 *
 * 与 `StringRecord` 不同，它允许使用 number 或 symbol 作为键；
 * 与 `EmptyRecord` 不同，它允许包含任意属性。
 * 常用于接收结构不确定或完全动态的外部数据（如 API 响应、配置合并等）。
 *
 * @example
 * const data: UnknownRecord = {
 *   id: 1,
 *   name: 'test',
 *   [Symbol('key')]: true,
 * }
 *
 * // 可以安全地访问，但类型为 unknown，需要类型守卫或断言
 * const value = data.id
 */
export type UnknownRecord = Record<PropertyKey, unknown>
