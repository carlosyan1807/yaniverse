import { Divider as DividerTarget } from './divider.tsx'
import { DividerContent } from './divider-content.tsx'
import { DividerRoot } from './divider-root.tsx'

/** Divider 单套公共面：完全体 + 部件 dot 键（`Divider.Root` / `Divider.Content`）。 */
export const Divider = Object.assign(DividerTarget, { Root: DividerRoot, Content: DividerContent })

export { type DividerProps } from './divider.tsx'
export { type DividerContentProps } from './divider-content.tsx'
export { type DividerRootProps } from './divider-root.tsx'

export { DividerContent, DividerRoot }
