import type { ReactElement, ReactNode } from 'react'
import { Children, Fragment, isValidElement } from 'react'

/** `visit` 的下钻指令：`descend` 继续、`skip` 不下钻、`stop` 终止整趟。 */
export type WalkDirective = 'descend' | 'skip' | 'stop'

export interface WalkChildrenOptions {
  /**
   * 访问每个元素子节点。`depth` 为结构层级：0 = 直接子层，
   * 透明元素（见 `transparent`）不下压层级。
   *
   * 返回 `undefined` 等效 `descend`。
   */
  visit: (element: ReactElement<{ children?: ReactNode }>, depth: number) => WalkDirective | undefined
  /**
   * 结构透明的元素：照常调用 `visit`，但其子节点保持相同 `depth`
   * （缺省只认 `Fragment` —— `<>…</>` 不构成包装层）。
   */
  transparent?: (element: ReactElement<{ children?: ReactNode }>) => boolean
  /** 结构层级上限，超过即不再下钻；缺省 32。 */
  maxDepth?: number
  /** 访问预算（仅计元素节点），耗尽即终止；缺省 1000。 */
  maxNodes?: number
}

const isFragment: NonNullable<WalkChildrenOptions['transparent']> = (element) => element.type === Fragment

/**
 * 遍历 React 子树的元素节点（前序），供各组件在 **dev** 阶段做结构校验。
 *
 * 只做遍历，不含任何规则、文案与组件知识——判据与警告留在调用方；
 * 因而本函数是**纯函数**：不读 React 状态、不 import 组件、不输出警告，
 * 也可以安全地用在渲染期（如 `kbd` 的 `containsSeparator`）。
 *
 * 约定：
 * - 非元素子节点（字符串 / 数字 / `null` / `boolean`）不调用 `visit`，也不下钻——它们是内容，不是结构；
 * - `visit` 返回 `descend`（或 `undefined`）才下钻，`skip` 只跳过该节点的子树，`stop` 立即终止；
 * - `maxDepth` / `maxNodes` 超限**静默终止**，由调用方决定是否需要提示。
 *
 * @param children - 待遍历的 React 子树
 * @param options - 遍历回调与预算
 * @example 检查「某个部件是否出现在任意深度」（要穿透自定义包装件）
 * ```ts
 * let found = false
 * walkChildren(children, {
 *   visit: (child) => {
 *     if (child.type === ItemText) { found = true; return 'stop' }
 *     return 'descend'
 *   },
 * })
 * ```
 * @example 检查「某个部件是否只能是直接子节点」（只穿透 Fragment）
 * ```ts
 * walkChildren(children, {
 *   visit: (child) =>
 *     child.type === KbdSeparator ? 'stop' : child.type === Fragment ? 'descend' : 'skip',
 * })
 * ```
 */
export function walkChildren(children: ReactNode, options: WalkChildrenOptions): void {
  const { visit, transparent = isFragment, maxDepth = 32, maxNodes = 1000 } = options
  let budget = maxNodes

  const walk = (node: ReactNode, depth: number): boolean => {
    for (const child of Children.toArray(node)) {
      if (!isValidElement<{ children?: ReactNode }>(child)) continue
      if (budget-- <= 0) return false

      const directive = visit(child, depth) ?? 'descend'
      if (directive === 'stop') return false
      if (directive === 'skip') continue

      const childDepth = transparent(child) ? depth : depth + 1
      if (childDepth > maxDepth) continue
      if (!walk(child.props.children, childDepth)) return false
    }

    return true
  }

  walk(children, 0)
}
