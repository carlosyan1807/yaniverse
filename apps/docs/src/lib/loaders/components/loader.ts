/**
 * 组件的加载与合并（渲染期，构建时执行一次）。
 *
 * 数据来源两条，都不改写：
 * - `react.json`：gen 提取的事实，Vite 原生 JSON import，改动即 HMR
 * - `overrides.<lang>.yaml`：手写覆写，走 `?raw` 进 Vite 依赖图——`?raw` 的 load 钩子里
 *   有 `this.addWatchFile(file)`，所以改 YAML 同样是 HMR，不是整页刷新
 *
 * 合并规则在 `merge.ts`，产物不落盘：`react.json` 永远是提取物，YAML 永远是手稿，
 * 两者各自可 review、可 diff，没有第三份需要同步的产物。
 *
 * 命名提醒：这里的 “loader” 指构建期的数据装配，与 Astro `astro:content` 的
 * `docsLoader()` / `i18nLoader()` 无关。
 */
import { parse as parseYaml } from 'yaml'

import { mergeComponentDoc } from './merge.ts'
import type { ComponentApi, ComponentDoc, ComponentOverrides } from './types.ts'

const apiModules = import.meta.glob<ComponentApi>('/src/catalog/react/components/*/react.json', {
  eager: true,
  import: 'default',
})

const overrideModules = import.meta.glob('/src/catalog/react/components/*/overrides.*.yaml', {
  eager: true,
  query: '?raw',
  import: 'default',
})

/** glob 键是构建期绝对路径（`/src/catalog/react/components/chip/react.json`），按目录段定位。 */
function findModule<T>(modules: Record<string, T>, component: string, suffix: string): T | undefined {
  const marker = `/catalog/react/components/${component}/`
  for (const [key, value] of Object.entries(modules)) {
    if (key.includes(marker) && key.endsWith(suffix)) return value
  }
  return undefined
}

const overrideCache = new Map<string, ComponentOverrides>()

function loadOverrides(component: string, lang: string): ComponentOverrides | undefined {
  const cacheKey = `${component}/${lang}`
  const cached = overrideCache.get(cacheKey)
  if (cached) return cached

  const raw = findModule(overrideModules, component, `/overrides.${lang}.yaml`)
  if (raw === undefined) return undefined

  const parsed = parseYaml(raw) ?? {}
  const overrides = parsed as ComponentOverrides
  overrideCache.set(cacheKey, overrides)
  return overrides
}

const docCache = new Map<string, ComponentDoc>()

/**
 * 组件的合并结果（组件件唯一入口）。
 *
 * 同一页组件与 ToC 中间件各取一次；按 component/lang 缓存合并结果，数据文件变动时模块重载、缓存清空。
 */
export function loadComponentDoc(component: string, lang: string): ComponentDoc {
  const cacheKey = `${component}/${lang}`
  const cached = docCache.get(cacheKey)
  if (cached) return cached

  const api = findModule(apiModules, component, '/react.json')
  if (!api) {
    throw new Error(`[catalog] 找不到 ${component} 的 react.json，先跑 pnpm --filter @yaniverse/docs gen:docs`)
  }

  const doc = mergeComponentDoc(api, loadOverrides(component, lang))
  docCache.set(cacheKey, doc)
  return doc
}
