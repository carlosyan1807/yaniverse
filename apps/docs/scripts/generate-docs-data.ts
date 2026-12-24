/**
 * docs 组件数据生成器（typedoc 消费层）：组件页的 JSON 数据源。
 *
 * 组件清单单一事实源 = typedoc 产物根模块（typedoc 基础配置 + 框架适配器的组件入口；
 * 每组件一个 index.ts）。part 归属不靠接口名前缀猜：`component-surface.ts` 用运行时
 * 导出结构 + TypeScript props 符号解析公开面，typedoc 只负责接口内 prop 类型/注释。
 *
 * 提取维度与来源：
 * - variants：design recipe 源码运行时读取（recipe.variants / defaultVariants）；
 *   recipe 按 design 导出约定 `camelCase(组件名)Recipe` 查找，是可选项——工具型组件
 *   （portal 等）没有 recipe，variants 落空数组，文档面不以 primitives-registry 为准。
 *   轴的展示类型从 typedoc 的轴成员取（`boolean` / 字面量联合），轴描述走同一
 *   源码文件的 JSDoc（extend 链递归，共享基座上的注释也能带出来）。缺失时落空串。
 * - parts：index.ts 公开面（运行时引用 + TS props 符号）；主组件一条、Object.assign
 *   成员组件各一条，真正不同的 .Root 保留、同引用 Root 合并在主组件里；独立组件 standalone
 * - types：其余公开导出的 interface/type alias 源码原文（排除 part 直接 props 类型与
 *   Context/use 家族；供 UI 类型链接/tooltip 直接展示，不重组代码）
 * - 域：按框架配置 `domainApis` 从同一份 typedoc raw 定位 hooks/utils 根模块，产出
 *   `catalog/<framework>/<domain>/data.gen.json`（函数签名 + 公开类型源码）；
 * - props：typedoc 全量 reflection JSON（主控先调用 TypeDoc API 产 `.cache/typedoc/<framework>.gen.json`），
 *   本脚本只做薄消费：类型串拼装 + 按声明文件路径过滤掉 DOM/React 原生面。
 *   变体轴不落 props——轴的事实只在 variants 段，props 表由渲染层合成。
 * - 手写面（data-* 说明、zh 文案覆盖、框架级共享 prop 文案）不进 gen：组件级与框架级
 *   overrides.<lang>.yaml 手工维护，本脚本只做一次校验并在写错/引用不存在时报错退出。
 *
 * 各段实现拆在 `scripts/lib/`：`component-surface.ts` 公开面组装、`ts-project.ts` TS 符号与
 * 源码解析、`ts-fallback.ts` props 兜底、`typedoc/reader.ts` 反射导航、`comment.ts` 注释解码、
 * `type-to-string.ts` 类型渲染、`recipe.ts` 轴、`props.ts` props、`prop-model.ts` prop 契约、
 * `domain-api.ts` 非组件域公开面、`overrides.ts` 覆盖层校验；框架路径/守卫在
 * `frameworks/react.ts`，共享类型在 `types.ts`。
 *
 * 前置：pnpm gen 主控先运行 TypeDoc API 生成 `.cache/typedoc/react.gen.json`（由 `scripts/generate.ts` 驱动本脚本）
 * 用法：pnpm --filter @yaniverse/docs gen（主控 scripts/generate.ts 驱动本脚本）；
 *        --check 只校验不写盘，--prune 清理仅含生成物的 orphan 目录。
 */

import fs from 'node:fs'
import path from 'node:path'
import { isDeepStrictEqual } from 'node:util'

/** design recipes 源码直读（tsx 运行，零 dist 依赖） */
import { camelCase } from '@yaniverse/toolkit'

import { isUtilityProp } from '#/lib/loaders/components/constants.ts'
import { buildFrameworkJsonSchema, buildJsonSchema } from '#/lib/loaders/components/overrides-schema.ts'
/** 类型单源：与前端消费件共享 lib/loaders/components/types.ts */
import type { ComponentApi, ComponentApiPart } from '#/lib/loaders/components/types.ts'
import { LOCALES } from '#/lib/locales.ts'
import { compareText, sortUnionMembers } from '#/lib/order.ts'

import * as recipes from '../../../packages/design/src/recipes/index.ts'
import { getComponentSurface } from './lib/component-surface.ts'
import { extractDomainApi } from './lib/domain-api.ts'
import { reactCatalog, reactFramework } from './lib/frameworks/react.ts'
import { validateOverrides } from './lib/overrides.ts'
import { extractAxisTypes, extractProps } from './lib/props.ts'
import { extractAxisDescriptions, extractVariants, formatStringLiteral } from './lib/recipe.ts'
import { getFileModuleContext } from './lib/ts-project.ts'
import { createTypedocReader } from './lib/typedoc/reader.ts'
import type { CatalogOutputConfig, ComponentFramework, TypedocRootModule } from './lib/types.ts'

const DOCS_ROOT = path.resolve(import.meta.dirname, '..')

/** 覆盖层语言后缀集合：统一来自 locales.ts，不依赖 content/i18n 目录文件名。 */
const validLangs = Object.values(LOCALES).map((locale) => locale.lang)

/**
 * `@element` 的取值格式：`none` 或裸小写标签名。
 *
 * docs 侧只做格式守卫，不维护 HTML 元素白名单——元素是否真实存在由 react 包的
 * 注释检查负责（`packages/react/scripts/lib/part-elements.ts`），docs 不是该知识的权威。
 * 这里只保证「注解写坏时构建失败」，而不是把 `@element dvi` 渲染成一颗错误的 badge。
 */
const ELEMENT_PATTERN = /^(none|[a-z][a-z0-9-]*)$/

function normalizeElement(raw: string, comp: string, part: string): string {
  const value = raw.trim()
  if (value === '') throw new Error(`gen:docs ${comp}.${part} 的 @element 为空`)
  if (!ELEMENT_PATTERN.test(value)) {
    throw new Error(`gen:docs ${comp}.${part} 的 @element「${value}」不合法：只允许 none 或裸小写标签名`)
  }
  return value
}

/** 单文件原子替换；不跨组件事务。 */
function writeFileAtomic(filePath: string, content: string): void {
  const tempPath = `${filePath}.${process.pid}.tmp`
  try {
    fs.writeFileSync(tempPath, content, 'utf-8')
    fs.renameSync(tempPath, filePath)
  } catch (error) {
    fs.rmSync(tempPath, { force: true })
    throw error
  }
}

interface Orphan {
  name: string
  dir: string
  hasManualFiles: boolean
}

function hasManualFiles(dirPath: string, catalogFile: string): boolean {
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    if (entry.isFile() && entry.name === catalogFile) continue
    if (entry.isDirectory() && !hasManualFiles(path.join(dirPath, entry.name), catalogFile)) continue
    return true
  }
  return false
}

function findOrphans(expected: ReadonlySet<string>, catalog: CatalogOutputConfig): Orphan[] {
  const outDir = catalog.catalogDir
  if (!fs.existsSync(outDir)) return []
  return fs
    .readdirSync(outDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !expected.has(entry.name))
    .map((entry) => {
      const dir = path.join(outDir, entry.name)
      return { name: entry.name, dir, hasManualFiles: hasManualFiles(dir, catalog.catalogFile) }
    })
    .sort((left, right) => compareText(left.name, right.name))
}

function reportOrphans(orphans: readonly Orphan[], prune: boolean): void {
  for (const orphan of orphans) {
    if (prune && !orphan.hasManualFiles) {
      fs.rmSync(orphan.dir, { recursive: true, force: true })
      console.log(`✓ 清理 orphan 目录 ${orphan.name}/（仅生成物）`)
    } else if (orphan.hasManualFiles) {
      console.warn(`⚠ ${orphan.name}/ 不在 typedoc 组件清单里，且含手写文件，未删除`)
    } else {
      console.warn(
        `⚠ ${orphan.name}/ 不在 typedoc 组件清单里（仅生成物，可用 pnpm --filter @yaniverse/docs gen --prune 清理）`,
      )
    }
  }
}

function checkJsonFile(filePath: string, expected: unknown, problems: string[]): void {
  const shown = path.relative(DOCS_ROOT, filePath).split(path.sep).join('/')
  if (!fs.existsSync(filePath)) {
    problems.push(`${shown}：文件不存在`)
    return
  }
  let actual: unknown
  try {
    actual = JSON.parse(fs.readFileSync(filePath, 'utf-8'))
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    problems.push(`${shown}：JSON 解析失败（${message}）`)
    return
  }
  if (!isDeepStrictEqual(actual, expected)) {
    problems.push(`${shown}：内容与当前源码提取结果不一致`)
  }
}

interface RecipeLike {
  slots?: Record<string, unknown>
  variants?: Record<string, Record<string, unknown>>
  defaultVariants?: Record<string, unknown>
}

function isRecipeLike(value: unknown): value is RecipeLike {
  return (typeof value === 'object' && value !== null) || typeof value === 'function'
}

function getRecipe(recipeName: string): RecipeLike | undefined {
  if (!Object.hasOwn(recipes, recipeName)) return undefined
  const value: unknown = Reflect.get(recipes, recipeName)
  return isRecipeLike(value) ? value : undefined
}

interface GenerateOptions {
  check: boolean
  prune: boolean
}

function componentNameFromModule(module: TypedocRootModule, sourceDir: string): string | undefined {
  const normalizedDir = sourceDir
    .replaceAll('\\', '/')
    .replace(/^\.?\//, '')
    .replace(/\/+$/, '')
  const marker = `${normalizedDir}/`
  const index = module.sourceFile.indexOf(marker)
  if (index === -1) return undefined
  const rest = module.sourceFile.slice(index + marker.length)
  return /^([^/]+)\/index\.ts$/.exec(rest)?.[1]
}

function findDomainModule(
  modules: readonly TypedocRootModule[],
  sourceFile: string,
  domain: string,
): TypedocRootModule {
  const hit = modules.find((module) => module.sourceFile === sourceFile || module.sourceFile.endsWith(`/${sourceFile}`))
  if (!hit) throw new Error(`gen:docs typedoc JSON 未找到 ${domain} 域入口模块 ${sourceFile}`)
  return hit
}

async function generateDocs(
  framework: ComponentFramework,
  catalog: CatalogOutputConfig,
  options: GenerateOptions,
): Promise<void> {
  const outDir = catalog.catalogDir
  if (!options.check) fs.mkdirSync(outDir, { recursive: true })
  const reader = createTypedocReader(framework.typedocJson)
  const modules = reader.getModules()
  if (!framework.componentSourceDir) throw new Error(`gen:docs ${catalog.framework} 缺少 componentSourceDir 配置`)
  const componentModules: { component: string; moduleName: string }[] = []
  for (const module of modules) {
    const component = componentNameFromModule(module, framework.componentSourceDir)
    if (!component) continue
    if (componentModules.some((entry) => entry.component === component)) {
      throw new Error(`gen:docs TypeDoc 根模块里出现重复组件 ${component}`)
    }
    componentModules.push({ component, moduleName: module.name })
  }
  if (componentModules.length === 0) {
    throw new Error(`gen:docs ${catalog.framework} 的 typedoc JSON 未找到组件模块（${framework.componentSourceDir}）`)
  }

  /** 全部组件提取结果；全部成功后再统一落盘（中途抛错不留半套产物） */
  const docs: { component: string; doc: ComponentApi }[] = []
  let fallbackCount = 0

  for (const { component: comp, moduleName } of componentModules) {
    const recipeName = `${camelCase(comp)}Recipe`
    const recipe = getRecipe(recipeName)
    const variants = recipe ? extractVariants(recipe) : []
    if (recipe) {
      const recipePath = path.resolve(import.meta.dirname, `../../../packages/design/src/recipes/${comp}.ts`)
      let axisDescriptions: Record<string, string>
      try {
        axisDescriptions = extractAxisDescriptions(recipePath, recipeName)
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error)
        throw new Error(`gen:docs ${comp}: 读取 recipe 描述失败（${recipePath}，recipe=${recipeName}）：${message}`, {
          cause: error,
        })
      }
      for (const axis of variants) {
        const description = axisDescriptions[axis.axis]
        if (description) axis.description = description
      }
    }

    const surface = await getComponentSurface(framework, comp)
    const axisTypes = extractAxisTypes(
      reader,
      moduleName,
      surface.parts.map((part) => part.propsNames),
      new Set(variants.map((axis) => axis.axis)),
    )
    for (const axis of variants) {
      axis.type =
        axisTypes[axis.axis] ??
        (axis.values.length > 0
          ? sortUnionMembers(axis.values.map((value) => formatStringLiteral(value))).join(' | ')
          : '')
      // boolean 轴常只定义 true 变体（false 走基础样式），但控件仍需要 false 选项
      if (axis.type === 'boolean') {
        for (const value of ['true', 'false']) {
          if (!axis.values.includes(value)) axis.values.push(value)
        }
      }
    }

    const parts: ComponentApiPart[] = []
    for (const part of surface.parts) {
      const extracted = extractProps({
        reader,
        framework,
        component: comp,
        typedocModule: moduleName,
        propsNames: part.propsNames,
        exportName: part.exportName,
      })
      if (extracted.usedFallback) fallbackCount += 1
      parts.push({
        name: part.name,
        ...(part.element !== undefined ? { element: normalizeElement(part.element, comp, part.name) } : {}),
        ...(part.standalone ? { standalone: true } : {}),
        description: part.description,
        props: extracted.props,
      })
    }
    const types = surface.types

    const missingElement = parts.filter((part) => part.element === undefined).map((part) => part.name)
    if (missingElement.length > 0) {
      console.warn(`⚠ ${comp}: 以下 part 没有 @element —— ${missingElement.join(', ')}`)
    }

    docs.push({ component: comp, doc: { component: comp, variants, parts, types } })
    const counts = parts.map((part) => `${part.name}:${part.props.length}${part.element ? `(${part.element})` : ''}`)
    console.log(
      `✓ ${comp}/${catalog.catalogFile}  variants=${variants.map((v) => v.axis).join(',')} parts[${counts.join(' | ')}] types=${Object.keys(types).length}`,
    )
  }

  // 覆盖层校验先行：引用完整性基于本次提取物（内存），失败则不落盘，避免坏产物上线。
  validateOverrides(
    catalog,
    validLangs,
    docs.map((item) => item.doc),
  )

  const domainApis: {
    config: NonNullable<CatalogOutputConfig['domainApis']>[number]
    data: ReturnType<typeof extractDomainApi>
  }[] = []
  for (const config of catalog.domainApis ?? []) {
    if (domainApis.some((item) => item.config.outputPath === config.outputPath)) {
      throw new Error(`gen:docs ${config.name} 域输出路径重复：${config.outputPath}`)
    }
    const module = findDomainModule(modules, config.sourceFile, config.name)
    const data = extractDomainApi(module, getFileModuleContext(framework, config.tsEntry))
    domainApis.push({ config, data })
  }

  const expected = new Set(docs.map((item) => item.component))
  const orphans = findOrphans(expected, catalog)
  const schema = buildJsonSchema()
  const frameworkSchema = buildFrameworkJsonSchema()

  if (options.check) {
    const problems: string[] = []
    for (const { component, doc } of docs) {
      checkJsonFile(path.join(outDir, component, catalog.catalogFile), JSON.parse(JSON.stringify(doc)), problems)
    }
    for (const { config, data } of domainApis) {
      checkJsonFile(config.outputPath, JSON.parse(JSON.stringify(data)), problems)
    }
    checkJsonFile(catalog.schemaPath, JSON.parse(JSON.stringify(schema)), problems)
    checkJsonFile(catalog.frameworkSchemaPath, JSON.parse(JSON.stringify(frameworkSchema)), problems)
    reportOrphans(orphans, false)
    if (problems.length > 0) {
      console.error(`✗ 生成物与当前源码不一致（${problems.length} 处）：`)
      for (const problem of problems) console.error(`  - ${problem}`)
      throw new Error('gen --check 失败：先运行 pnpm --filter @yaniverse/docs gen 更新 catalog')
    }
    console.log(`✓ 生成物与当前源码一致（${docs.length} 个组件 + ${domainApis.length} 个域 + schema）`)
  } else {
    // 全部组件提取成功后才写；每个 JSON 先写临时文件再 rename，单文件不会写一半。
    for (const { component, doc } of docs) {
      const compDir = path.join(outDir, component)
      fs.mkdirSync(compDir, { recursive: true })
      writeFileAtomic(path.join(compDir, catalog.catalogFile), `${JSON.stringify(doc, null, 2)}\n`)
    }
    for (const { config, data } of domainApis) {
      fs.mkdirSync(path.dirname(config.outputPath), { recursive: true })
      writeFileAtomic(config.outputPath, `${JSON.stringify(data, null, 2)}\n`)
      console.log(
        `✓ ${catalog.framework}/${config.name}/${path.basename(config.outputPath)} functions=${Object.keys(data.functions).length} types=${Object.keys(data.types).length}`,
      )
    }
    reportOrphans(orphans, options.prune)
    writeFileAtomic(catalog.schemaPath, `${JSON.stringify(schema, null, 2)}\n`)
    fs.mkdirSync(path.dirname(catalog.frameworkSchemaPath), { recursive: true })
    writeFileAtomic(catalog.frameworkSchemaPath, `${JSON.stringify(frameworkSchema, null, 2)}\n`)
    console.log('✓ schema/components.gen.json')
    console.log('✓ schema/framework.gen.json')
  }

  const allParts = docs.flatMap(({ doc }) => doc.parts)
  const allProps = allParts.flatMap((part) => part.props)
  const domainStats = Object.fromEntries(
    domainApis.map(({ config, data }) => [
      config.name,
      { functions: Object.keys(data.functions).length, types: Object.keys(data.types).length },
    ]),
  )
  const stats = {
    components: docs.length,
    parts: allParts.length,
    props: allProps.length,
    types: docs.reduce((count, { doc }) => count + Object.keys(doc.types).length, 0),
    fallback: fallbackCount,
    emptyProps: allParts.filter((part) => part.props.length === 0).length,
    missingElement: allParts.filter((part) => part.element === undefined).length,
    missingPartDescription: allParts.filter((part) => part.description === '').length,
    missingPropDescription: allProps.filter((prop) => prop.description === '' && !isUtilityProp(prop.name)).length,
    domains: domainStats,
  }
  console.log(`ℹ 提取统计 ${JSON.stringify(stats)}`)
}

async function main(): Promise<void> {
  const args = new Set(process.argv.slice(2))
  const check = args.has('--check')
  const prune = args.has('--prune')
  if (check && prune) throw new Error('gen:docs 的 --check 与 --prune 不能同时使用')
  await generateDocs(reactFramework, reactCatalog, { check, prune })
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error))
  process.exitCode = 1
})
