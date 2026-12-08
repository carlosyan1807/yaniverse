import type { CSSProperties, ElementType } from 'react'

import type { ClassValue } from '@yaniverse/design/styling'

/**
 * `styled` 家族（`styled` 单节点 / `createStyleContext` 多 part）的共用层：
 * part 通道 props 类型（`WithPartChannels`）、className 放宽段、displayName 工具。
 */

/**
 * displayName 推断：字符串 tag 直接返回；组件取 displayName → name → 兜底常量。
 * 两处 styled 工厂（`styled.ts` / `create-style-context.ts`）的 displayName 约定单点。
 */
export function getComponentName(Component: ElementType) {
  if (typeof Component === 'string') return Component
  return Component.displayName ?? Component.name ?? 'UnknownComponent'
}

/** className 放宽段：值为 tv `ClassValue`（数组/falsy 条件拼装），wrapper 经 tv 消化为 string 再注入底层，底层组件契约不变 */
export type PartClassName = { className?: ClassValue | undefined }

/** Omit 底层 ComponentProps 的 string className 换放宽段——裸交叉时 `string & ClassValue` 交回 string，放宽无效 */
export type RelaxClassName<T> = Omit<T, 'className'> & PartClassName

/**
 * part 级样式通道：`classNames` 与 `styles` 总是成对出现在 Root props 上，
 * 合并为一个类型，生成器与公共 props 面只写一次。
 *
 * - `classNames`：值为 tv `ClassValue`（数组/falsy 条件拼装），与 part 函数 className 受理面等同；
 * - `styles`：值为 `CSSProperties`，覆盖优先级低于子元素自身的 style。
 */
export interface WithPartChannels<Parts extends PropertyKey = string> {
  /** 以子元素名称为键名的对象，为子元素覆盖 className。 */
  classNames?: Partial<Record<Parts, ClassValue>> | undefined
  /** 以子元素名称为键名的对象，为子元素覆盖 inline style。 */
  styles?: Partial<Record<Parts, CSSProperties>> | undefined
}
