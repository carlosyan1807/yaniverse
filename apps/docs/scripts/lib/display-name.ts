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
