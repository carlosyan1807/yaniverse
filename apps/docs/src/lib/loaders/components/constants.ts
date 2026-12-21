/**
 * 跨层共享的 props 名单（生成器 `scripts/lib/props.ts` 与渲染件 `props-table.astro` 共用）。
 *
 * 名单是 `as const` 数组而不是 Set：消费方靠类型守卫收窄出字面量类型，名单增删会同时
 * 反映到 `HiddenProp` / `UtilityProp` 上（i18n 键、`t()` 调用、gen 过滤都跟类型走），
 * 避免第二份手写联合类型漂移。三项的 includes 查找成本可以忽略。
 *
 * 两个名单分开是因为语义不同：
 * - `HIDDEN_PROPS`：**完全不进数据**。组件之间语义完全一致，进 `react.json` 只是把同一句话
 *   在每个组件里重复一遍（`className` 拼到根节点）。
 * - `UTILITY_PROPS`：**进数据但文案不落**。它们是「组合/透传」类能力，默认收进折叠区；
 *   说明文案是横切面文案，内容 i18n 的 `component.props.<name>` 一处维护，提取物里描述
 *   为空，overrides 写了才有覆盖值（`asChild` / `classNames` / `styles`，后续还会增长）。
 */

/** 完全不进 props 表的 prop。 */
export const HIDDEN_PROPS = ['className'] as const

/** `HIDDEN_PROPS` 的字面量类型。 */
export type HiddenProp = (typeof HIDDEN_PROPS)[number]

/** 进表但默认收进折叠区的通用 prop；文案走 i18n 的 `component.props.<name>`。 */
export const UTILITY_PROPS = ['asChild', 'classNames', 'styles'] as const

/** `UTILITY_PROPS` 的字面量类型。 */
export type UtilityProp = (typeof UTILITY_PROPS)[number]

/** `name` 是否属于 `HIDDEN_PROPS`（守卫形态，调用方不需要断言）。 */
export function isHiddenProp(name: string): name is HiddenProp {
  return (HIDDEN_PROPS as readonly string[]).includes(name)
}

/** `name` 是否属于 `UTILITY_PROPS`（守卫形态，调用方不需要断言）。 */
export function isUtilityProp(name: string): name is UtilityProp {
  return (UTILITY_PROPS as readonly string[]).includes(name)
}
