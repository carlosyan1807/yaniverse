import { isString } from '@yaniverse/toolkit/predicate'

import { COMPONENT_ROUTE_SEGMENT } from '#/lib/examples/constants.ts'
import type { ExampleEntry } from '#/lib/examples/scan.ts'
import { EXAMPLE_ROOTS, scanExamples } from '#/lib/examples/scan.ts'
import type { ExampleFramework, ExampleMode } from '#/lib/examples/types.ts'

import type { MdastPlugin } from './types.ts'

/**
 * 示例加载器（试点）：编译期把 MDX 里的 `<Example name="avatar-basic" />`
 * 展开成静态 import + `<ExampleDemo client:load />`，同时保留 name 供
 * `Example.astro` 查源码。
 *
 * 为什么要编译期展开：Astro 的动态 tag 不支持 client 指令，而 `Example.astro`
 * 需要在运行时按 name 选示例；在 MDX 编译前把选择固定成静态标签，才能既保留
 * SSR/hydration，又不给每个示例写 wrapper 或手写几百个分支。
 *
 * 示例归 docs 的 catalog；framework 从 MDX 页面路径（`.../react/components/...`）
 * 取得，供 `mode="only"` 生成 `client:only="react"`。用 Sätteri 的 mdast 插件而不是
 * remark：Astro 7 的 markdown 处理器是 Sätteri，MDX 继承它，remark 插件在这里不会执行。
 */

const PENDING = 'yaniverse:example-loader:pending'
const MODES = ['load', 'idle', 'visible', 'only'] as const satisfies readonly ExampleMode[]
const FRAMEWORKS: ReadonlySet<string> = new Set(EXAMPLE_ROOTS.map((root) => root.framework))

type Visitor = NonNullable<MdastPlugin['mdxJsxFlowElement']>
type MdastContext = Parameters<NonNullable<MdastPlugin['after']>>[1]
type MdastContent = Parameters<MdastContext['insertChildAt']>[2]

interface ExampleImport {
  demoId: string
  specifier: string
}

interface Pending {
  imports: Map<string, ExampleImport>
  index: number
  framework: ExampleFramework | undefined
  examples: Map<string, ExampleEntry>
}

const isExampleMode = (value: string): value is ExampleMode => (MODES as readonly string[]).includes(value)

const frameworkOf = (fileURL: URL | undefined): ExampleFramework | undefined => {
  if (!fileURL) return undefined
  const segments = decodeURIComponent(fileURL.pathname).split('/')
  const componentIndex = segments.indexOf(COMPONENT_ROUTE_SEGMENT)
  const segment = componentIndex > 0 ? segments[componentIndex - 1] : undefined
  if (!segment || !FRAMEWORKS.has(segment)) return undefined
  return segment as ExampleFramework
}

const attributeValue = (attributes: Parameters<Visitor>[0]['attributes'], key: string): string | undefined => {
  const attribute = attributes.find((item) => 'name' in item && item.name === key)
  return isString(attribute?.value) ? attribute.value : undefined
}

const demoNode = (demoId: string, mode: ExampleMode, framework: ExampleFramework): MdastContent => {
  const attributes = []
  if (mode === 'only') {
    attributes.push({ type: 'mdxJsxAttribute', name: 'client:only', value: framework })
  } else {
    attributes.push({ type: 'mdxJsxAttribute', name: `client:${mode}`, value: null })
  }

  return { type: 'mdxJsxFlowElement', name: demoId, attributes, children: [] } as unknown as MdastContent
}

export function exampleLoader(): MdastPlugin {
  return {
    name: 'yaniverse-example-loader',
    before(_root, ctx) {
      const framework = frameworkOf(ctx.fileURL)
      ctx.data[PENDING] = {
        imports: new Map(),
        index: 0,
        framework,
        examples: new Map(
          (framework ? scanExamples().filter((entry) => entry.framework === framework) : []).map((entry) => [
            entry.name,
            entry,
          ]),
        ),
      } satisfies Pending
    },
    mdxJsxFlowElement(node, ctx) {
      if (node.name !== 'Example') return

      const name = attributeValue(node.attributes, 'name')
      // 旧写法（`code` + children）继续走手写源码；试点只接管显式 name 的示例。
      if (!name) return

      const pending = ctx.data[PENDING] as Pending
      if (!pending.framework) {
        throw new Error(
          `[example-loader] 无法从页面路径确定示例 framework：${ctx.fileURL?.pathname ?? '（无 fileURL）'}`,
        )
      }

      const example = pending.examples.get(name)
      if (!example) {
        throw new Error(
          `[example-loader] 找不到示例「${name}」。可用：${[...pending.examples.keys()].sort().join(', ')}`,
        )
      }

      const rawMode = attributeValue(node.attributes, 'mode')
      if (rawMode !== undefined && !isExampleMode(rawMode)) {
        throw new Error(`[example-loader] 示例「${name}」的 mode「${rawMode}」无效；可用：${MODES.join(', ')}`)
      }
      const mode = rawMode ?? 'load'

      let imported = pending.imports.get(name)
      if (!imported) {
        imported = { demoId: `ExampleDemo${pending.index}`, specifier: example.specifier }
        pending.imports.set(name, imported)
        pending.index += 1
      }

      const attributes = node.attributes.filter((item) => !('name' in item) || item.name !== 'mode')
      ctx.replaceNode(node, {
        ...node,
        attributes,
        children: [demoNode(imported.demoId, mode, pending.framework)],
      } as unknown as MdastContent)
    },
    after(root, ctx) {
      const pending = ctx.data[PENDING] as Pending | undefined
      if (!pending || pending.imports.size === 0) return

      const esm = [...pending.imports.values()].map(({ demoId, specifier }) => ({
        type: 'mdxjsEsm',
        value: `import ${demoId} from '${specifier}'`,
      }))
      // frontmatter 必须留在最前；import 紧随其后。
      const insertAt = root.children[0]?.type === 'yaml' ? 1 : 0
      ctx.insertChildAt(root, insertAt, esm as unknown as MdastContent)
    },
  } satisfies MdastPlugin
}
