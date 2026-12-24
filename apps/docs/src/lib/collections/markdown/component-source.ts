/**
 * 组件 catalog 的 Markdown 来源。
 *
 * 这是唯一知道 react.gen.json / overrides.<lang>.yaml 目录布局与描述字段路径的模块：
 * 读取 catalog（含框架级共享 overrides）并复用 `loaders/components/merge.ts` 合并，再把所有非空描述字段
 * 摊成通用 Markdown fragments 交给 markdown collection。
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { parse as parseYaml } from 'yaml'

import { mergeComponentDoc } from '#/lib/loaders/components/merge.ts'
import type { ComponentApi, ComponentOverrides, FrameworkOverrides } from '#/lib/loaders/components/types.ts'
import { LOCALES } from '#/lib/locales.ts'
import { componentPageId } from '#/lib/page-route.ts'

import {
  dataAttrDescriptionKey,
  partDescriptionKey,
  propDescriptionKey,
  variantDescriptionKey,
} from './component-keys.ts'
import type { MarkdownFragmentGroup, MarkdownSource } from './types.ts'

const CATALOG_ROOT = './src/catalog/react'
const COMPONENT_CATALOG_DIR = `${CATALOG_ROOT}/components`
const COMPONENT_API_FILE = 'react.gen.json'

function catalogRootOf(root: URL): string {
  return fileURLToPath(new URL(CATALOG_ROOT, root))
}

function catalogDirOf(root: URL): string {
  return fileURLToPath(new URL(COMPONENT_CATALOG_DIR, root))
}

function collectComponentFragments(root: URL): MarkdownFragmentGroup[] {
  const catalogRoot = catalogRootOf(root)
  const catalogDir = catalogDirOf(root)
  const groups: MarkdownFragmentGroup[] = []
  const componentDirs = readdirSync(catalogDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join(catalogDir, entry.name, COMPONENT_API_FILE)))
    .map((entry) => entry.name)
    .sort()

  const frameworkOverrides = new Map<string, FrameworkOverrides | undefined>()
  for (const locale of Object.values(LOCALES)) {
    const file = join(catalogRoot, `overrides.${locale.lang}.yaml`)
    frameworkOverrides.set(
      locale.lang,
      existsSync(file) ? ((parseYaml(readFileSync(file, 'utf8')) ?? {}) as FrameworkOverrides) : undefined,
    )
  }

  for (const dirName of componentDirs) {
    const componentDir = join(catalogDir, dirName)
    const api = JSON.parse(readFileSync(join(componentDir, COMPONENT_API_FILE), 'utf8')) as ComponentApi
    if (api.component !== dirName) {
      throw new Error(
        `[component-markdown] ${dirName}/${COMPONENT_API_FILE} 的 component=${api.component} 与目录不一致`,
      )
    }

    for (const [localeKey, locale] of Object.entries(LOCALES)) {
      const overrideFile = join(componentDir, `overrides.${locale.lang}.yaml`)
      const overrides = existsSync(overrideFile)
        ? ((parseYaml(readFileSync(overrideFile, 'utf8')) ?? {}) as ComponentOverrides)
        : undefined
      const doc = mergeComponentDoc(api, overrides, frameworkOverrides.get(locale.lang))
      const fragments: Record<string, string> = {}
      const put = (key: string, text: string): void => {
        if (text.trim() !== '') fragments[key] = text
      }

      for (const part of doc.parts) {
        put(partDescriptionKey(part.name), part.description)
        for (const prop of part.props) {
          put(propDescriptionKey(part.name, prop.name), prop.description)
        }
        part.dataAttrs.forEach((attr, index) => {
          put(dataAttrDescriptionKey(part.name, index), attr.description)
        })
      }
      for (const axis of doc.variants) {
        put(variantDescriptionKey(axis.axis), axis.description)
      }

      groups.push({ id: componentPageId(localeKey, api.component), fragments })
    }
  }

  return groups
}

export const componentMarkdownSource: MarkdownSource = {
  name: 'component-markdown',
  collect: collectComponentFragments,
  watch: (root) => [catalogRootOf(root)],
}
