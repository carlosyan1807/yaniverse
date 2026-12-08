type KbdComponent = typeof KbdTarget & {
  Root: typeof KbdRoot
  Group: typeof KbdGroup
  Separator: typeof KbdSeparator
  displayName?: string | undefined
}

import { Kbd as KbdTarget } from './kbd.tsx'
import { KbdGroup } from './kbd-group.tsx'
import { KbdRoot } from './kbd-root.tsx'
import { KbdSeparator } from './kbd-separator.tsx'

/**
 * Kbd 公共面：单键完全体直出 + 部件 dot 键。
 *
 * `Kbd` 即单键糖（查表解析 + 内置 KeyLabel 展开，一个 Kbd 即一个键，
 * 多键组合请用 Group）；`Kbd.Root` 哑 chrome 盒（自定义单键内容逃生口）；
 * `Kbd.Group` 组合壳（keyValues 数据驱动或 children 复合）；
 * `Kbd.Separator` 逐缝分隔符（显式使用即整组转手动穿插）。
 * KeyLabel 不公开——它渲染的 `<abbr title>` 是「显示名 ≠ 键名」时才出现的内部实现
 * （无 label 差异时不会多这个节点），样式槽 `keyLabel` 仍在 recipe。
 */
export const Kbd: KbdComponent = Object.assign(KbdTarget, {
  Root: KbdRoot,
  Group: KbdGroup,
  Separator: KbdSeparator,
})

export { type KbdProps } from './kbd.tsx'
export { KbdGroup, type KbdGroupChildrenProps, type KbdGroupKeyValuesProps, type KbdGroupProps } from './kbd-group.tsx'
export { KbdRoot, type KbdRootProps } from './kbd-root.tsx'
export { KbdSeparator, type KbdSeparatorProps } from './kbd-separator.tsx'
export { type KbdKeyDefinition, type KbdKeyName, type KbdKeyValue } from './keys.ts'
