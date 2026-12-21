import { pageComponent } from '#/lib/api-sections.ts'
import { loadComponentDoc } from '#/lib/loaders/components/loader.ts'

import { localizeExampleSource } from './localize.ts'
import { exampleSources } from './sources.ts'
import type { ExampleName } from './types.ts'

/** 页面级示例源码解析的输入。 */
export interface ResolveExampleSourceOptions {
  /** 显式源码；与 `name` 同时给出时以它为准。 */
  code?: string | undefined
  /** 示例 id；用于查源码表与注解文案。 */
  name?: ExampleName | undefined
  /** 当前文档路由：提供所在组件与语言。 */
  route: { entry: { id: string }; lang: string }
}

/**
 * 解析示例在页面上展示的源码：显式 `code` 优先，否则按 `name` 查源码表；
 * 页面命中组件且存在对应文案时，替换注释里的 `{{key}}` 占位。
 */
export function resolveExampleSource({ code, name, route }: ResolveExampleSourceOptions): string | undefined {
  const source = code ?? (name ? exampleSources[name] : undefined)
  if (!source || !name) return source

  const component = pageComponent(route)
  const example = component && name.startsWith(`${component}-`) ? name.slice(component.length + 1) : undefined
  if (!component || !example) return source

  const exampleTexts = loadComponentDoc(component, route.lang).examples[example] ?? {}
  return localizeExampleSource(source, exampleTexts, name)
}
