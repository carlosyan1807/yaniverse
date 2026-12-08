'use client'

import type { ComponentType } from 'react'

import type { ComponentConfigContextValue } from '#/providers/config/context.ts'
import { useConfigSelector } from '#/providers/config/use-config-selector.ts'
import { createContext } from '#/utils/create-context.ts'

import { getComponentName } from './styled-common.ts'

/**
 * 组件文案通道（ark 封装件与自创组件共用）。
 *
 * 三级链恒定：组件缺省表（`<comp>/translations.ts`，中文兜底）→ `ConfigProvider` 同名分节 → 显式 prop。
 * 命名一律 `Translations`（`TabsTranslations` / `useTranslations` / `withTranslations`），不跟随上游
 * （ark 的 `XxxIntlTranslations` 是同一通道的原物，公共面不导出——见 `primitives.ts` 的 `Translations` 短名）。
 *
 * 文件内四件同源，拆开就得导出内部 context：
 * - 类型层：`TranslationSection` / `SectionTranslations` / `Filled`
 * - 合并层：`useTranslations`（本地算） / `useRootTranslations`（读最近 Root 的结果）
 * - 下发层：`RootTranslationsContext`（HOC 专用，不导出） / `withTranslations`
 */

/**
 * 分节键：`ComponentConfigContextValue` 中带 `translations` 字段的分节。
 *
 * 键名即组件名 camelCase（`tags-input` → `tagsInput`）；行为开关分节（`button`/`menu`/…）
 * 与 `dataTable`（文案走 `labels`，非本通道）自动出局——写错组件名即编译错。
 */
export type TranslationSection = {
  [K in keyof ComponentConfigContextValue]: ComponentConfigContextValue[K] extends { translations?: unknown }
    ? K
    : never
}[keyof ComponentConfigContextValue]

/** 分节对应的文案类型（含扩展字段，取自组件 `translations.ts` 的公共别名） */
export type SectionTranslations<K extends TranslationSection> = NonNullable<
  ComponentConfigContextValue[K] extends { translations?: infer V } ? V : never
>

/**
 * 补齐可选字段：`Required` 只去 `?`，保留 `| undefined`（zag 字段全带该联合），
 * 「全字段有值」必须连 `undefined` 一起剥掉。
 */
export type Filled<T> = { [K in keyof T]-?: NonNullable<T[K]> }

/** Root 下发的已合并文案，按分节存（HOC 写入，`useRootTranslations` 读取） */
type RootTranslationsValue = Partial<Record<TranslationSection, object | undefined>>

const [RootTranslationsContext, useRootTranslationsValue] = createContext<RootTranslationsValue>({
  name: 'RootTranslationsContext',
  strict: false,
  defaultValue: {},
})

/**
 * 组件文案本地合并：`fallback`（缺省表）→ `ConfigProvider` 分节 → `layers`（由远到近，后者胜）。
 *
 * 覆盖层 `undefined` 的层与字段跳过（不覆盖下层）。
 * **不读祖先 Root 的注入值**——那是 `useRootTranslations` 的职责；HOC 必须用本函数，
 * 否则嵌套同组件时内层 Root 会继承外层文案。
 *
 * @param section - 分节键（组件名 camelCase）
 * @param fallback - 组件缺省表（`translations.ts` 导出，全字段有值）
 * @param layers - 显式覆盖层（近端优先，如 Root prop → 子件 prop）
 * @returns 合并结果（全字段有值）
 * @example
 * ```ts
 * const translations = useTranslations('chip', chipTranslations, rootTranslations, ownTranslations)
 * ```
 */
export function useTranslations<K extends TranslationSection>(
  section: K,
  fallback: Filled<SectionTranslations<K>>,
  ...layers: Array<Partial<SectionTranslations<K>> | undefined>
): Filled<SectionTranslations<K>> {
  const fromProvider = useConfigSelector((config) => {
    // 分节含 translations 由 TranslationSection 约束保证；indexed access 在泛型下丢失该事实
    const sectionValue = config[section] as unknown as { translations?: Partial<SectionTranslations<K>> | undefined }
    return sectionValue.translations
  })
  const merged: Record<string, unknown> = { ...fallback }

  for (const layer of [fromProvider, ...layers]) {
    if (layer === undefined) continue
    for (const [key, value] of Object.entries(layer)) {
      if (value !== undefined) merged[key] = value
    }
  }

  return merged as Filled<SectionTranslations<K>>
}

/**
 * 子件读取「最近 Root 合并后的文案」（含 Root 显式 prop 层）。
 *
 * 用途：封装层自建件（zag 无对应 part / 无对应文案键）拿不到 Root 的 `translations` prop，
 * 例如 tabs 的滚动按钮、floating-panel 的关闭按钮。
 * 无 Root 注入时回退本地合并（`ConfigProvider` + 缺省表），因此可脱离 Provider 单独使用。
 *
 * @param section - 分节键
 * @param fallback - 组件缺省表（作为回退基线与字段补齐）
 * @returns 合并结果（全字段有值）
 * @example
 * ```ts
 * const { scrollPrevTriggerLabel } = useRootTranslations('tabs', tabsTranslations)
 * ```
 */
export function useRootTranslations<K extends TranslationSection>(
  section: K,
  fallback: Filled<SectionTranslations<K>>,
): Filled<SectionTranslations<K>> {
  const local = useTranslations(section, fallback)
  const injected = useRootTranslationsValue()[section]
  if (injected === undefined) return local

  // 注入值是 Root 侧同一合并链的结果（全字段），运行时形状与本分节一致；context 存的是去类型化对象
  return { ...local, ...injected } as Filled<SectionTranslations<K>>
}

/** `withTranslations` 选项 */
export interface WithTranslationsOptions {
  /**
   * 是否把合并结果作为 `translations` prop 转发给底层。
   * - `true`（默认）：ark Root 用——zag 从 props 读文案
   * - `false`：自创组件用——只下发 `RootTranslationsContext`，避免自定义 prop 落到 DOM
   */
  forward?: boolean | undefined
}

/**
 * 注入组件文案的根包装（ark 封装件与自创组件的 `Root` 通道）。
 *
 * 合并链（`useTranslations`）后做两件事：把结果经 `RootTranslationsContext` 下发给后代
 * （封装层自建件与自创组件部件都用 `useRootTranslations` 读）；`forward` 为真时再作为
 * `translations` prop 交给底层（zag Root 读它）。
 *
 * **放置规则**：HOC 挂在「组件层」（ark 的 primitives Root / 自创组件的薄根），
 * 不挂在 `withProvider`/`styled` 这类 DOM 绑定产物上，也不挂在自身不收 `translations` 的组件上——
 * 否则自定义 prop 会穿透成 `translations="[object Object]"`。自创组件一律传 `{ forward: false }`。
 *
 * `RootProvider` 不包：zag 从 machine 取值，React 侧无法注入。
 *
 * @param Component - 被包裹的根组件（Ark Root 或自创薄根）
 * @param section - ConfigProvider 分节键（组件名 camelCase）
 * @param fallback - 组件缺省表（`translations.ts` 导出）
 * @param options - `forward`：是否向底层转发合并结果（自创组件传 `false`）
 * @example
 * ```ts
 * // ark 封装件（zag 消费 translations prop）
 * export const Root = withTranslations(withProvider(Pagination.Root, 'root'), 'pagination', paginationTranslations)
 * // 自创组件（薄根，只下发 context）
 * export const ChipRoot = withTranslations(ChipRootImpl, 'chip', chipTranslations, { forward: false })
 * ```
 */
export function withTranslations<P extends object, K extends TranslationSection>(
  Component: ComponentType<P>,
  section: K,
  fallback: Filled<SectionTranslations<K>>,
  options?: WithTranslationsOptions | undefined,
): ComponentType<Omit<P, 'translations'> & { translations?: Partial<SectionTranslations<K>> | undefined }> {
  const forward = options?.forward ?? true

  function WithTranslations(
    props: Omit<P, 'translations'> & { translations?: Partial<SectionTranslations<K>> | undefined },
  ) {
    const { translations, ...rest } = props
    const merged = useTranslations(section, fallback, translations)
    const ancestor = useRootTranslationsValue()
    // forward：合并结果回灌底层（zag 消费）；不 forward：保持原始 props，文案只走 context，
    // DOM 绑定层因此收不到自定义属性
    const patched = (forward ? { ...rest, translations: merged } : rest) as unknown as P

    return (
      <RootTranslationsContext value={{ ...ancestor, [section]: merged }}>
        <Component {...patched} />
      </RootTranslationsContext>
    )
  }

  WithTranslations.displayName = `WithTranslations(${getComponentName(Component)})`

  return WithTranslations
}
