import { camelCase } from '@yaniverse/toolkit'

/**
 * 组件 recipe 导出名统一约定：组件目录名 camelCase 后加 `Recipe`。
 * 注册表不再登记 recipe 字段，生成器与检查脚本共用这一推导。
 */
export function recipeNameOf(component: string): string {
  return `${camelCase(component)}Recipe`
}
