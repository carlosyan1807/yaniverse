/**
 * part 名与 part 级注释。
 *
 * 注释只有一个事实源：typedoc 的 reflection。导出形态决定注释落点——
 * `export const` 在 `node.comment`、`export function` 在 `signatures[0].comment`，
 * 统一由 `readComment` 处理。docs 不读 react 包的手写注册表：
 * registry 的 `partElements` / `partComments` 是 gen:primitives 的输入，
 * 产物已经写进源码 JSDoc，绕回注册表等于让 docs 依赖生成器的内部数据。
 */

import { pascalCase } from '@yaniverse/toolkit'

import { displayName, getTypedocRoot, readComment } from './typedoc.ts'

/** 接口名 → part 名（ChipLabelProps → Label；ButtonProps → Root） */
export function partName(iface: string, comp: string): string {
  return displayName(iface, comp)
}

/** 一条 part 注释的两个维度：正文（可空）与渲染元素（`@element` 的值） */
export interface PartComment {
  text: string
  /** `div` / `span` / `none` 等；`undefined` 表示源码没标 */
  element: string | undefined
}

/**
 * 一个 part 的注释：按候选名在 typedoc 模块里找反射，命中即读。
 *
 * 候选名是「组件前缀 + part」与 part 本身：`Root` 的组件名就是组件本体
 * （Button/IconButton），其余拼前缀（AvatarRoot）。找不到返回空注释。
 */
export function extractPartComment(comp: string, part: string): PartComment {
  const pascalComp = pascalCase(comp)
  const candidates = [`${pascalComp}${part}`, part === 'Root' ? pascalComp : part]
  const module = getTypedocRoot().children.find((entry) => entry.name === comp)

  for (const name of candidates) {
    const node = module?.children?.find((child) => child.name === name && child.kind !== 256)
    if (!node) continue
    const { description, element } = readComment(node)
    if (description || element) return { text: description, element }
  }
  return { text: '', element: undefined }
}
