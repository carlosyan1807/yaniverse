/**
 * docs 组件数据生成器（typedoc 消费层）：组件页的 JSON 数据源。
 *
 * 组件清单单一事实源 = typedoc.json 的 entryPoints（每组件一个 index.ts）。
 * 本脚本从这里推导要产 catalog 的组件：entry 路径取 components/ui/<name>/index.ts
 * 的目录段，与 react 包 primitives-registry 对齐拿 recipe；接口面不手工列——
 * typedoc.gen.json 模块内 kind=256 且名字以组件前缀开头的 *Props 全收，
 * hand-written 组装体名（如 AvatarProps，仅当 RootProps 同在时视为别名）与
 * Context/Translations/Details/Use* 等非部件面自动排除。
 *
 * 提取维度与来源：
 * - variants：design recipe 源码运行时读取（recipe.variants / defaultVariants）；
 *   轴的展示类型从 typedoc 的轴成员取（`boolean` / 字面量联合），轴描述走同一
 *   源码文件的 JSDoc（extend 链递归，共享基座上的注释也能带出来）。缺失时落空串。
 * - parts：接口序（`assignOrderedInterfaces` 的运行时装配序），一个接口一个 part；
 *   part 名 = 接口名剥组件前缀与 Props 后缀（ButtonProps → Root）
 * - props：typedoc 全量 reflection JSON（`pnpm exec typedoc` 先产 typedoc.gen.json），
 *   本脚本只做薄消费：类型串拼装 + 按声明文件路径过滤掉 DOM/React 原生面。
 *   变体轴不落 props——轴的事实只在 variants 段，props 表由渲染层合成。
 * - 手写面（data-* 说明、zh 文案覆盖）不进 gen：overrides.<lang>.yaml 同目录手工维护，
 *   本脚本只做一次校验并在写错/引用不存在时报错退出。
 *
 * 各段实现拆在 `scripts/lib/`：`typedoc.ts` 导航、`type-to-string.ts` 类型渲染、
 * `recipe.ts` 轴、`parts.ts` part 注释、`props.ts` props、`overrides.ts` 覆盖层校验。
 *
 * 前置：pnpm --filter @yaniverse/docs exec typedoc（产 .cache/typedoc.gen.json）
 * 用法：pnpm --filter @yaniverse/docs run gen:docs（= typedoc && tsx scripts/generate-docs-data.ts）
 */

import fs from 'node:fs'
import path from 'node:path'

/** design recipes 源码直读（tsx 运行，零 dist 依赖） */
import * as recipes from '../../../packages/design/src/recipes/index.ts'
import { REGISTRY } from '../../../packages/react/scripts/primitives-registry.ts'
import { buildJsonSchema } from '../src/catalog/schema/components.ts'
/** 类型单源：与前端消费件共享 catalog/types.ts（tsx 走相对路径） */
import type { ComponentApi, ComponentApiPart, ComponentVariantAxis } from '../src/catalog/types.ts'
import { isStandalonePart } from './lib/display-name.ts'
import { validateOverrides } from './lib/overrides.ts'
import { extractPartComment, partName } from './lib/parts.ts'
import { extractProps } from './lib/props.ts'
import { extractAxisDescriptions, extractVariants } from './lib/recipe.ts'
import { typeToString } from './lib/type-to-string.ts'
import { assignOrderedInterfaces, collectInterfaces, findInterface, getTypedocComponents } from './lib/typedoc.ts'

const outDir = path.resolve(import.meta.dirname, '../src/catalog/react/components')
fs.mkdirSync(outDir, { recursive: true })

/** 覆盖层语言后缀集合：`content/i18n/*.json` 的文件名即 Starlight 语言代码（BCP 47） */
const i18nDir = path.resolve(import.meta.dirname, '../src/content/i18n')
const validLangs = fs
  .readdirSync(i18nDir)
  .filter((file) => file.endsWith('.json'))
  .map((file) => file.slice(0, -'.json'.length))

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

/**
 * 变体轴的展示类型：从 typedoc 里承载 recipe 的接口取（`boolean` / 字面量联合）。
 *
 * 不靠值域猜：`true` / `false` 两个值域键既可能是 boolean 轴，也可能真的是字符串，
 * 只有 typedoc 的静态类型不会误判。接口按 part 序找第一个含轴名的（即 Root 面），
 * 找不到时回退 `'a' | 'b'` 拼联合。
 */
function axisTypeMap(modName: string, interfaces: string[], variants: ComponentVariantAxis[]): Record<string, string> {
  const axisNames = new Set(variants.map((axis) => axis.axis))
  for (const interfaceName of interfaces) {
    const types: Record<string, string> = {}
    for (const prop of findInterface(modName, interfaceName).children ?? []) {
      if (axisNames.has(prop.name)) types[prop.name] = typeToString(prop.type)
    }
    if (Object.keys(types).length > 0) return types
  }
  return {}
}

// REGISTRY 对齐：form 标记 + recipe 名（REGISTRY 是全量注册表，缺项即报错）
const registryEntries = new Map(REGISTRY.map((entry) => [entry.name, entry]))

/** 全部组件提取结果；全部成功后再统一落盘（中途抛错不留半套产物） */
const docs: { component: string; doc: ComponentApi }[] = []

for (const comp of getTypedocComponents()) {
  const registryEntry = registryEntries.get(comp)
  if (!registryEntry) throw new Error(`gen:docs 组件 ${comp} 不在 primitives-registry，先在 react 包注册`)
  const { form, recipe: recipeName } = registryEntry
  if (!recipeName || form === 'manual') throw new Error(`gen:docs 组件 ${comp} 无 recipe（manual 形态），不属于文档面`)

  const recipe = (
    recipes as unknown as Record<
      string,
      {
        slots?: Record<string, unknown>
        variants?: Record<string, Record<string, unknown>>
        defaultVariants?: Record<string, unknown>
      }
    >
  )[recipeName]
  if (!recipe) throw new Error(`gen:docs recipe 不存在：${recipeName}`)

  const variants = extractVariants(recipe)
  const axisDescriptions = extractAxisDescriptions(
    path.resolve(import.meta.dirname, `../../../packages/design/src/recipes/${comp}.ts`),
    recipeName,
  )
  for (const axis of variants) {
    const description = axisDescriptions[axis.axis]
    if (description) axis.description = description
  }

  const interfaces = await assignOrderedInterfaces(comp, collectInterfaces(comp, comp))
  const axisTypes = axisTypeMap(comp, interfaces, variants)
  for (const axis of variants) {
    axis.type =
      axisTypes[axis.axis] ?? (axis.values.length > 0 ? axis.values.map((value) => `'${value}'`).join(' | ') : '')
    // boolean 轴常只定义 true 变体（false 走基础样式），但控件仍需要 false 选项
    if (axis.type === 'boolean') {
      for (const value of ['true', 'false']) {
        if (!axis.values.includes(value)) axis.values.push(value)
      }
    }
  }

  const parts: ComponentApiPart[] = interfaces.map((iface) => {
    const name = partName(iface, comp)
    const comment = extractPartComment(comp, name)
    return {
      name,
      ...(comment.element ? { element: normalizeElement(comment.element, comp, name) } : {}),
      ...(isStandalonePart(iface, comp) ? { standalone: true } : {}),
      description: comment.text,
      props: extractProps(comp, iface),
    }
  })

  const missingElement = parts.filter((part) => part.element === undefined).map((part) => part.name)
  if (missingElement.length > 0) {
    console.warn(`⚠ ${comp}: 以下 part 没有 @element —— ${missingElement.join(', ')}`)
  }

  docs.push({ component: comp, doc: { component: comp, variants, parts } })
  const counts = parts.map((part) => `${part.name}:${part.props.length}${part.element ? `(${part.element})` : ''}`)
  console.log(`✓ ${comp}/react.json  variants=${variants.map((v) => v.axis).join(',')} parts[${counts.join(' | ')}]`)
}

// 覆盖层校验先行：引用完整性基于本次提取物（内存），失败则不落盘，避免坏产物上线。
validateOverrides(
  outDir,
  validLangs,
  docs.map((item) => item.doc),
)

// 原子落盘：全部组件提取成功后才写（中途失败不会留下新旧混杂的产物）
for (const { component, doc } of docs) {
  const compDir = path.join(outDir, component)
  fs.mkdirSync(compDir, { recursive: true })
  fs.writeFileSync(path.join(compDir, 'react.json'), `${JSON.stringify(doc, null, 2)}\n`, 'utf-8')
}

// 孤儿产物：entryPoints 删了但旧目录还在。overrides/examples 是手写件，不自动删，只提示。
const expected = new Set(docs.map((item) => item.component))
for (const entry of fs.readdirSync(outDir, { withFileTypes: true })) {
  if (entry.isDirectory() && !expected.has(entry.name)) {
    console.warn(`⚠ ${entry.name}/ 不在 typedoc 组件清单里（旧产物？确认后手动删除，可能含手写 overrides/examples）`)
  }
}

const schemaPath = path.resolve(import.meta.dirname, '../src/catalog/schema/components.json')
fs.writeFileSync(schemaPath, `${JSON.stringify(buildJsonSchema(), null, 2)}\n`, 'utf-8')
console.log('✓ schema/components.json')
