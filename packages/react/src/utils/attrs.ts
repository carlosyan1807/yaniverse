import type { RecipeFn, RecipeParts } from '@yaniverse/design/recipes'
import { keys } from '@yaniverse/toolkit/object'
import { kebabCase } from '@yaniverse/toolkit/string'

/**
 * 状态 attr 双工具（zag `@zag-js/dom-query` 同语义移植）：
 *
 * - `dataAttr`：`true` → `''`（data-* 属性存在，值空串），`false`/`undefined` 不落——
 *   CSS 端 `[data-x]` 裸存在匹配不会误命中；`explicit` 档输出 `'true'/'false'` 双显串，
 *   仅配 `data-[x=true]:` 值匹配形态使用（禁与 `[data-x]` 裸匹配共存，'false' 会误命中）。
 * - `ariaAttr`：`true` → `'true'`，否则不落——aria 侧从无落 `'false'` 的合法形态。
 *
 * 两档对 `guard === undefined`（未声明）恒不落：未声明 ≠ 显式 false。
 */
export function dataAttr(guard: boolean | undefined, explicit?: boolean): string | undefined {
  if (guard === undefined) return undefined
  return explicit ? (guard ? 'true' : 'false') : guard ? '' : undefined
}

export function ariaAttr(guard: boolean | undefined): 'true' | undefined {
  return guard ? 'true' : undefined
}

/** part 名联合：复用 design 的 RecipeParts（多 part 排除 'base'；单节点固定 'root'） */
type PartKeys<TRecipe extends RecipeFn> = RecipeParts<TRecipe>

/**
 * 类型级 kebab 化（camelCase 单字母边界 → `-x`）：与运行时 {@link kebabCase} 在
 * 当前 slot 键语料上零分歧（208 键审计：无连写大写/数字/大写开头）。
 *
 * 运行时多出的能力（缩写切分 `HTTPResponse`→`http-response`、数字分词、分隔符
 * 归一）类型层不建模——真出现此类键时类型与运行时分叉，靠 review 发现（改名即解）。
 */
type KebabCase<S extends string> = S extends `${infer Head}${infer Tail}`
  ? `${Head extends Lowercase<Head> ? Head : `-${Lowercase<Head>}`}${KebabCase<Tail>}`
  : S

/** 单 part 的 attr 对象：键为 `data-<scope>-<part>` 字面量（IDE 悬停可见，DX） */
type PartAttr<TScope extends string, TPart extends string> = Readonly<Record<`data-${TScope}-${KebabCase<TPart>}`, ''>>

/**
 * 为自实现组件的部件生成稳定的 `data-<scope>-<part>` 属性对象。
 *
 * 归属三行（永久边界，与 ark/zag 升级无关）：
 * - 自写组件 + ark 封装新增 part → 本工具产出，新格式（presence 空串，与 zag `dataAttr(true)→''` 同律）。
 * - ark recipe 内消费 machine 产出 → 旧 `data-scope`/`data-part` 选择器永久保留。
 * - machine 运行时产出 → zag/anatomy 旧双 key，不经本工具，不动。
 *
 * parts 从 `recipe.slots` 运行时推导（改 part 名自动同步）。注意 tailwind-variants
 * 会在 slots 配置对象上注入 `base: undefined`（内部实现细节），需过滤；类型层
 * 由 `RecipeParts`（design）排除 'base' 键，与运行时 filter 双保险。
 *
 * 单节点 recipe（无 slots）part 固定 `'root'`。scope 约定为组件目录名（kebab-case），
 * 手传无类型约束，靠 review 保障一致。
 *
 * @param recipe - 来自 `@yaniverse/design/recipes` 的 recipe 函数
 * @param scope - 组件 scope 名（kebab-case，如 `'date-input'`）
 * @returns `{ root: attrs, ... }` 静态对象（引用稳定，可安全展开）
 * @example
 * ```ts
 * // primitives.ts 中实例化导出
 * export const partAttrs = createPartAttrs(inputRecipe, 'input')
 *
 * // 行为组件中展开（位于 props 之前，可被调用方覆盖）
 * <Root {...partAttrs.root} />
 * <Input {...partAttrs.input} />
 * ```
 */
export function createPartAttrs<TRecipe extends RecipeFn, TScope extends string>(recipe: TRecipe, scope: TScope) {
  const normalizedScope = kebabCase(scope)
  const tvSlotKeys = keys(recipe.slots ?? {})
  const parts = tvSlotKeys.length > 0 ? tvSlotKeys.filter((part) => part !== 'base') : ['root']

  return Object.fromEntries(
    parts.map((part) => [part, { [`data-${normalizedScope}-${kebabCase(part)}`]: '' as const }]),
  ) as { [K in PartKeys<TRecipe>]: PartAttr<KebabCase<TScope>, K> }
}
