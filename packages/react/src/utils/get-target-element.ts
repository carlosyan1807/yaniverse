import type { RefObject } from 'react'

import { isFunction } from '@yaniverse/toolkit/predicate'

/** 可被归一为目标的元素类型（含文档与窗口，便于在更外层做 DOM 操作） */
export type DOMTarget = HTMLElement | Element | Document | Window

/**
 * `getTargetElement` 接受的目标输入类型。
 *
 * 支持四种形态：
 * - 直接传入元素（或 `null` / `undefined`）
 * - 传入返回元素的函数（惰性求值，调用时才取元素）
 * - 传入 React `RefObject`（读取其 `.current`）
 * - 留空（此时回退到 `defaultElement`）
 */
export type TargetElement<T extends DOMTarget = Element> =
  | (() => T | null | undefined)
  | T
  | null
  | undefined
  | RefObject<T | null | undefined>

/**
 * 将多种形态的目标输入归一为一个具体元素。
 *
 * @param target - 目标元素输入（元素 / 函数 / RefObject，或 null/undefined）
 * @param defaultElement - 当 `target` 为空（`null` / `undefined`）时返回的默认元素；**SSR 环境下会被忽略**
 * @returns 归一后的目标元素；SSR（`window` 不存在）环境下始终返回 `undefined`，忽略 `defaultElement`
 * @template T - 目标元素类型，约束为 `DOMTarget`，默认 `Element`
 * @example
 * getTargetElement(ref, document.documentElement) // ref.current 存在则返回它，否则返回 <html>
 * getTargetElement(() => document.querySelector('#app')) // 惰性函数形态
 * getTargetElement(someElement) // 直接传入元素
 */
export function getTargetElement<T extends DOMTarget = Element>(
  target: TargetElement<T>,
  defaultElement?: T | null | undefined,
): T | null | undefined {
  // SSR 守卫：无 window 时直接返回 undefined，忽略 defaultElement
  if (typeof window === 'undefined') {
    return undefined
  }

  if (!target) {
    return defaultElement
  }

  if (isFunction(target)) {
    return target()
  }
  // ref 形态：duck typing，任何带 `current` 字段的对象都视为 ref
  if ('current' in target) {
    return target.current
  }

  return target
}
