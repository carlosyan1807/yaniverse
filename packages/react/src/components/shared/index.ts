/**
 * components 共享基础设施：recipe 与 styled 绑定机制。
 *
 * 文件组织（按主题聚类，独立于 components/ui 的公共组件面）：
 * - `as-child.ts`：`resolveAsChild`（asChild 归一化：单元素判定 + 类名 twMerge 预合并 + 降级警告）、
 *   `delegateAsChild`（把 asChild 交给底层组件，字符串元素上清掉）、
 *   `injectBuiltin`（asChild 下把不可省的内置件注入宿主 children）、
 *   `withoutAsChild`（完全体件的 asChild 收口：类型 `Omit` + 运行期摘键）
 * - `item-text.ts`：`validateItemText`——Item 内文本锚点校验（dev-only，全量下钻）
 * - `translations.tsx`：文案通道全件——`TranslationSection` / `SectionTranslations` / `Filled` 类型、
 *   `useTranslations`（本地合并）/ `useRootTranslations`（读最近 Root）/ `withTranslations`（HOC 注入 + 下发）
 * - `styled-common.ts`：styled 家族（`styled` 单节点 / `createStyleContext` 多 part）共用层——
 *   part 通道 props 类型（`WithPartChannels`）、className 放宽段、displayName 工具
 * - `styled.ts`：**单节点**形态——recipe 绑定单个原语组件，产物即 React 组件
 * - `create-style-context.ts`：**多 part** 形态——recipe 绑定带 slot 的组件组，
 *   产出 `withProvider` / `withContext` / `withRootProvider` / `useStyleContext`
 *
 * 命名约定 `shared/` 表明这是跨包共享的组件基础设施，不等同于 `components/ui` 的成品组件；
 * 第一方 pro 包通过 `@yaniverse/react/components` 的再导出消费，普通应用方应只通过
 * `@yaniverse/react/components` 顶层入口使用成品组件。
 */

export { ariaAttr, createPartAttrs, dataAttr } from '#/utils/attrs.ts'
export { getLimitState } from '#/utils/limit.ts'

export {
  type AsChildInjection,
  type AsChildResolution,
  delegateAsChild,
  injectBuiltin,
  resolveAsChild,
  withoutAsChild,
} from './as-child.ts'
export { createStyleContext } from './create-style-context.ts'
export { type ValidateItemTextOptions, validateItemText } from './item-text.ts'
export { styled } from './styled.ts'
export { type RelaxClassName, type WithPartChannels } from './styled-common.ts'
export {
  type Filled,
  type SectionTranslations,
  type TranslationSection,
  useRootTranslations,
  useTranslations,
  type WithTranslationsOptions,
  withTranslations,
} from './translations.tsx'
