import type { ElementType, ReactElement, ReactNode } from 'react'
import { cloneElement, createElement, Fragment, isValidElement } from 'react'

import type { ClassValue } from '@yaniverse/design/styling'
import { cn } from '@yaniverse/design/styling'
import { isArray, isBoolean, isNil, isNumber, isString } from '@yaniverse/toolkit'

import { warning } from '#/utils/warning.ts'

/** `resolveAsChild` 的产物：交给底层组件（ark）的三个字段 */
export interface AsChildResolution {
  /** 是否按 asChild 渲染；false 时调用方按默认元素渲染 */
  asChild: boolean
  children: ReactNode
  /** 注入默认元素的类名；asChild 成立时为 undefined（类名已并入子元素） */
  className: string | undefined
}

/**
 * asChild 归一化：把「我们的 part 类名」并入宿主的单个子元素，并处理非单元素的情况。
 *
 * **为什么需要它**：ark 的 `asChild` 走 `getAsChild`——只认**单个** React 元素
 * （`isValidElement`），否则整件 `return null`（渲染空白）。而我们的多个 part 会在
 * 同一元素里自带内置节点（`Indicator` / `Arrow` / `HiddenInput` …），children 天然是
 * 数组 → asChild 静默失效。
 *
 * **顺带修的类冲突**：ark 侧 `mergeProps` 的 className 用 clsx 纯拼接（无 twMerge），
 * 且数组类名会被它的 `str?.trim?.()` 丢掉。这里先 `cn` 归一（同一 twMerge 实例），
 * 再把结果写进子元素、把我们的 className 让位（传 undefined），ark 那次拼接退化为空操作。
 *
 * **边界**：本函数不重组子树、不注入兄弟节点、不改 asChild 语义——只做「单元素判定 +
 * 类名预合并」。多元素时降级为默认元素渲染（保留调用方内容，不渲染空白）并给出 dev 警告。
 *
 * @param args.asChild - 调用方是否要求 asChild
 * @param args.children - 调用方子节点（应为单个 React 元素）
 * @param args.className - 本 part 的 recipe 类名（tv 已归一为 string）；无类名场景传 `''`
 * @param args.name - 警告来源标识（组件名）
 */
export function resolveAsChild({
  asChild,
  children,
  className,
  name,
}: {
  asChild?: boolean | undefined
  children?: ReactNode
  className?: string | undefined
  name: string
}): AsChildResolution {
  if (!asChild) return { asChild: false, children, className }

  if (!isValidElement(children)) {
    warning(
      name,
      `asChild 只接受单个 React 元素，收到${describeChildren(children)}；本次按默认元素渲染（asChild 不生效），内容不会丢失。`,
    )
    return { asChild: false, children, className }
  }

  const child = children as ReactElement<{ className?: ClassValue | undefined }>
  return {
    asChild: true,
    children: cloneElement(child, { className: cn(className, child.props.className) }),
    className: undefined,
  }
}

/** `injectBuiltin` 的产物：可直接喂给 ark part 的 asChild + children */
export interface AsChildInjection {
  asChild: boolean
  children: ReactNode
}

/** 装不下孩子的元素：往里注入内置件会产出非法 HTML（`<input>` 里塞 `<input>`） */
const VOID_ELEMENTS = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'param',
  'source',
  'track',
  'wbr',
])

/**
 * 内置件注入：把**不可省**的内置节点（HiddenInput 等）与 children 摆在一起，asChild 时塞进宿主。
 *
 * 两种形态，内置件都在 children 之后（仓内统一顺序：children 在前）：
 * - 非 asChild：`children + builtin` 平铺，交给默认元素渲染；
 * - asChild：`cloneElement(宿主, …, <>{宿主 children}{builtin}</>)`，内置件进到宿主里面。
 *
 * 为什么不能像装饰件那样「asChild 就让位」：表单件省掉就丢提交值/可访问名。装饰件
 * （Indicator / Arrow）可省，用内联三元让位即可，不必走这里。
 *
 * 前置条件不满足时**不注入**（返回 `asChild: false`，内置件退回平铺，内容不丢）：
 * ① `children` 是单个 ReactElement；② 不是 Fragment（props 无处安放）；③ 宿主不是空元素
 * （`<input>` / `<img>` 装不下孩子）。
 *
 * @param args.asChild - 调用方是否要求 asChild
 * @param args.children - 调用方子节点（asChild 时为宿主元素）
 * @param args.builtin - 内置节点；`null` / `false` 视为无
 * @param args.name - 警告来源标识（组件名）
 */
export function injectBuiltin({
  asChild,
  children,
  builtin,
  name,
}: {
  asChild?: boolean | undefined
  children?: ReactNode
  builtin?: ReactNode
  name: string
}): AsChildInjection {
  // 有无内置节点不影响「asChild 是否成立」的判定：校验先做，注入后做
  const hasBuiltin = !(isNil(builtin) || builtin === false)
  // children 在前、内置件在后：应用层的 `first:` 落在自己写的节点上
  const withBuiltin = hasBuiltin ? createElement(Fragment, null, children, builtin) : children

  if (!asChild) return { asChild: false, children: withBuiltin }

  if (!isValidElement(children)) {
    warning(
      name,
      `asChild 需要单个 React 元素，收到${describeChildren(children)}；本次按默认元素渲染，内容与内置节点都不会丢。`,
    )
    return { asChild: false, children: withBuiltin }
  }

  if (!hasBuiltin) return { asChild: true, children }

  const host = children as ReactElement<{ children?: ReactNode }>
  if (host.type === Fragment) {
    warning(name, 'asChild 的宿主是 Fragment，没有地方挂内置节点；本次按默认元素渲染。')
    return { asChild: false, children: withBuiltin }
  }
  if (isString(host.type) && VOID_ELEMENTS.has(host.type)) {
    warning(name, `asChild 的宿主是 <${host.type}>，装不下内置节点（会产出非法 HTML）；本次按默认元素渲染。`)
    return { asChild: false, children: withBuiltin }
  }

  return {
    asChild: true,
    children: cloneElement(host, undefined, createElement(Fragment, null, host.props.children, builtin)),
  }
}

/** 把非法 children 说成人话，用于警告文案 */
function describeChildren(children: ReactNode): string {
  if (isNil(children)) return '空 children'
  if (isBoolean(children)) return '条件渲染的空值'
  if (isString(children) || isNumber(children)) return '纯文本'
  if (isArray(children)) return `${children.length} 个子节点`
  return typeof children
}

/**
 * 把 asChild 交给底层组件（工厂专用）：返回「剥掉 asChild 的 props + 按需回填的 asChild」。
 *
 * asChild 是复合元件（ark factory）的契约；落到字符串元素（`'div'`）上会变成未知 DOM
 * 属性并被 React 告警——注意 **`undefined` 也照样告警**（实测 React 19 对驼峰未知属性
 * 无论值是否为 undefined 都警告），所以只能把键**摘掉**，不能填 undefined。
 *
 * **必须无条件覆盖**：`asChild` 降级为 false 时要把调用方传的 true 一并摘掉，否则底层仍按
 * asChild 走 `getAsChild` → 渲染空白。
 */
export function delegateAsChild<TProps extends { asChild?: boolean | undefined }>(
  Component: ElementType,
  props: TProps,
  asChild: boolean,
): Omit<TProps, 'asChild'> & { asChild?: boolean } {
  const { asChild: _consumed, ...rest } = props
  if (isString(Component)) return rest
  return asChild ? { ...rest, asChild: true } : rest
}

/**
 * 完全体件的 asChild 收口：运行期把 `asChild` 键摘掉（类型层由 `Omit<…, 'asChild'>` 声明）。
 *
 * **为什么两层都要**：类型层只是编译期承诺，JS 调用方、`{...props}` 转发、以及
 * `any` 断言都能把它带进来；而 `asChild` 一旦落到 ark part 上就会走 `getAsChild`，
 * 完全体的根子节点是「多个装配件」→ 判定失败 → 整件渲染空白（静默）。
 *
 * 摘键而不是置 `undefined`：React 19 对驼峰未知属性**无论 true 还是 undefined** 都会告警，
 * 只有键不存在才是干净的。
 *
 * 用法：`const { …解构…, ...rest } = withoutAsChild(props)`。
 *
 * @param props - 调用方 props（可能夹带 `asChild`）
 * @returns 不含 `asChild` 的新对象
 */
export function withoutAsChild<TProps extends object>(props: TProps): TProps {
  const { asChild: _ignored, ...rest } = props as TProps & { asChild?: boolean | undefined }
  return rest as TProps
}
