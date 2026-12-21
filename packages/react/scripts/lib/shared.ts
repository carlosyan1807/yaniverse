import { createRequire } from 'node:module'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

import { camelCase } from '@yaniverse/toolkit'

/**
 * 脚本共享基础：workspace 路径/环境、design recipe 加载、recipe 命名约定、
 * 生成导出排序与输出前缀。仅 packages/react/scripts 内部使用；领域探测逻辑留在 lib/ 对应模块。
 */

/** packages/react 根目录（scripts/lib/ 向上两级） */
export const REACT_ROOT = path.resolve(import.meta.dirname, '../..')
/** 仓库根目录 */
export const ROOT = path.resolve(REACT_ROOT, '../..')
/** 组件源码目录 */
export const COMPONENTS_DIR = path.join(REACT_ROOT, 'src/components')
/** UI 组件目录 */
export const UI_DIR = path.join(COMPONENTS_DIR, 'ui')

const requireFromReact = createRequire(path.join(REACT_ROOT, 'package.json'))
const arkPkgPath = requireFromReact.resolve('@ark-ui/react/package.json')
/** @ark-ui/react dist 目录（生成与检查共用的 Ark 声明/运行时来源） */
export const ARK_DIST = path.join(path.dirname(arkPkgPath), 'dist')
/** 从 @ark-ui/react 包上下文解析子路径（`@ark-ui/react/<comp>`） */
export const requireFromArk = createRequire(arkPkgPath)

/** 动态加载 design recipe 桶（tsx `--conditions=yaniverse` 下解析源码导出） */
export async function loadDesignRecipes(): Promise<Record<string, unknown>> {
  const url = pathToFileURL(path.join(ROOT, 'packages/design/src/recipes/index.ts')).href
  return (await import(url)) as Record<string, unknown>
}

/**
 * 组件 recipe 导出名统一约定：组件目录名 camelCase 后加 `Recipe`。
 * 注册表不再登记 recipe 字段，生成器与检查脚本共用这一推导。
 */
export function recipeNameOf(component: string): string {
  return `${camelCase(component)}Recipe`
}

/** 生成器导出排序契约：与 biome organizeImports 的大小写不敏感字母序一致。 */
export const byName = (a: { name: string }, b: { name: string }) => {
  const an = a.name.toLowerCase()
  const bn = b.name.toLowerCase()
  return an < bn ? -1 : an > bn ? 1 : 0
}

/**
 * 脚本输出前缀（退出码由 check.ts / gen-primitives main 统一设置，不在此层）：
 * 普通进度输出（生成总结、表格报告）不收口，仅统一 ❌/⚠️/💡/✅ 四前缀。
 * 字符约束：不用 U+2139（形似 i 触发 VSCode 混淆提示）；⚠️ 的 U+FE0F 虽触发
 * 「不可见字符」提示，但单字符 ⚠ 在部分终端字体缺字形——显示实测优先，保留 ⚠️。
 */
export const fail = (msg: string) => {
  console.error(`❌ ${msg}`)
}
export const warn = (msg: string) => {
  console.warn(`⚠️ ${msg}`)
}
export const info = (msg: string) => {
  console.log(`💡 ${msg}`)
}
export const ok = (msg: string) => {
  console.log(`✅ ${msg}`)
}
