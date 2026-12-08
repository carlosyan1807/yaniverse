type InputGroupComponent = typeof InputGroupRoot & {
  Root: typeof InputGroupRoot
  Addon: typeof InputGroupAddon
  displayName?: string | undefined
}

import { InputGroupAddon } from './input-group-addon.tsx'
import { InputGroupRoot } from './input-group-root.tsx'

/**
 * InputGroup 单套公共面：持框容器 + 外层装饰位（addon）。
 *
 * Group 持框（边框/底/圆角/高 + 状态反射），host 在组内自去框；
 * 装饰位 per-Addon 实例维度（同一 Group 可多实例混排，align 定方向）。
 * host 的盒内静态位（leading/trailing）归各家自有，不在此处。
 */
export const InputGroup: InputGroupComponent = Object.assign(InputGroupRoot, {
  Root: InputGroupRoot,
  Addon: InputGroupAddon,
})

export { type InputGroupContextValue, useInputGroupContext } from './context.ts'
export { type InputGroupAddonAlign, type InputGroupAddonProps } from './input-group-addon.tsx'
export { type InputGroupRootProps, type InputGroupRootProps as InputGroupProps } from './input-group-root.tsx'

export { InputGroupAddon, InputGroupRoot }
