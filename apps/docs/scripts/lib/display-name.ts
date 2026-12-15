/**
 * 接口名 → part 展示名的规则（只服务生成器）。
 *
 * `react.json` 里的 `parts[].name` 由这里决定，页面的 `### Avatar.Fallback`
 * 与 `<PartApi part="Fallback" />` 都用同一个词，三者靠约定对齐。
 */
import { pascalCase } from '@yaniverse/toolkit'

/** ChipLabelProps → `Label`；ButtonProps → `Root`（组件本体无后缀，即根）。 */
export function displayName(iface: string, comp: string): string {
  // 目录名可能是 kebab-case（item-content）——前缀比对必须用它对应的 PascalCase
  const pascalComp = pascalCase(comp)
  const base = iface.replace(/Props$/, '')
  if (base === pascalComp) return 'Root'
  if (base.startsWith(pascalComp)) return base.slice(pascalComp.length)
  return base
}

/**
 * 该接口是否是组件目录里的「独立组件」（不在 `Component` 的 Object.assign 装配体内）。
 *
 * button 目录同时导出 `Button` 与 `IconButton` 两个独立组件：`IconButtonProps`
 * 不以 `Button` 开头，页面标题应直接用 `IconButton` 而不是 `Button.IconButton`。
 * 判据与 `displayName` 的剥前缀规则同源：既不等于组件名、也不以组件名开头。
 */
export function isStandalonePart(iface: string, comp: string): boolean {
  const pascalComp = pascalCase(comp)
  const base = iface.replace(/Props$/, '')
  return base !== pascalComp && !base.startsWith(pascalComp)
}
