/**
 * Sätteri 插件共用的最小类型面。
 *
 * 从 `SatteriProcessorOptions` 的插件表反推 visit / before 的签名，而不是手写一份：
 * 手写会在 Sätteri 升级时静默漂移；提取的话，上游类型一变，这里的 typecheck 直接报红。
 */
import type { SatteriProcessorOptions } from '@astrojs/markdown-satteri'
import type { ViteUserConfig } from 'astro'

type HastEntries = NonNullable<SatteriProcessorOptions['hastPlugins']>
/** `PluginEntry` 联合里去掉工厂函数 / 嵌套数组 / 空值，只剩插件定义对象 */
type HastEntry = NonNullable<HastEntries[number]>
type HastDefinition = Exclude<
  HastEntry,
  ((...args: never[]) => unknown) | readonly unknown[] | null | undefined | false
>
type HastElementVisitor = Extract<NonNullable<HastDefinition['element']>, { visit: unknown }>

/** hast 插件定义（`before` / `after` / `element` / `mdxJsxFlowElement` 等钩子） */
export type HastPlugin = HastDefinition
/** hast 元素访问器收到的节点（Readonly） */
export type HastNode = Parameters<HastElementVisitor['visit']>[0]

type MdastEntries = NonNullable<SatteriProcessorOptions['mdastPlugins']>
type MdastEntry = NonNullable<MdastEntries[number]>
type MdastDefinition = Exclude<
  MdastEntry,
  ((...args: never[]) => unknown) | readonly unknown[] | null | undefined | false
>
/** mdast 插件定义（MDX JSX / ESM 阶段；可做结构替换与 import 注入） */
export type MdastPlugin = MdastDefinition

type RawPlugin = Exclude<
  Awaited<NonNullable<ViteUserConfig['plugins']>[number]>,
  false | null | undefined | readonly unknown[]
>
export type VitePlugin = RawPlugin extends infer P ? (P extends { enforce?: unknown } ? P : never) : never
