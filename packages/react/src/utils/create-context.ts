import type { Context } from 'react'
import { createContext as createReactContext, use } from 'react'

/**
 * createContext 的选项
 *
 * @template T - Context 值的类型
 */
interface CreateContextOptions<T> {
  /** Context 名称，用于 displayName 与错误信息 */
  name: string
  /** 严格模式：值为未设置状态时是否直接抛错，默认 true */
  strict?: boolean
  /** 非严格模式下回退使用的默认值 */
  defaultValue?: T
}

const UNSET = Symbol('ContextUnset')

/**
 * 创建带错误兜底的 Context 工厂，返回 [Context, useContext] 元组。
 *
 * 与 React 原生 `useContext` 不同，本工厂的 `useContext` 在组件树中没有对应
 * Provider 时会显式抛错（strict 模式）或回退到 `defaultValue`，避免静默读到未设置值。
 *
 * @template T - Context 值的类型
 * @param options - 创建选项：name 必填，strict / defaultValue 可选
 * @returns 只读元组 `[Context, useContext]`，分别用于提供值与消费值
 * @throws 组件未处于对应 Provider 内且 strict 为 true 时抛出 Error；
 * strict 为 false 时回退 defaultValue，未提供 defaultValue 则返回 undefined
 * @example
 * ```ts
 * const [ThemeContext, useTheme] = createContext<Theme>({ name: 'Theme' })
 * // <ThemeContext value={theme}>{children}</ThemeContext>
 * // const theme = useTheme()
 * ```
 */
export function createContext<T>(options: CreateContextOptions<T>): readonly [Context<T>, () => T] {
  const { name, strict = true, defaultValue } = options
  const Context = createReactContext<T | typeof UNSET>(UNSET)
  Context.displayName = name

  function useContext(): T {
    const value = use(Context)

    if (value === UNSET) {
      if (strict) {
        throw new Error(`Context ${name} 必须在 ${name}Provider 内使用`)
      }

      return defaultValue as T
    }

    return value
  }

  return [Context as Context<T>, useContext]
}
