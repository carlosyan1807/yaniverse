import { Link as LinkTarget } from './link.tsx'
import { LinkIndicator } from './link-indicator.tsx'
import { LinkRoot } from './link-root.tsx'

/** Link 单套公共面：完全体 + 部件 dot 键（`Link.Root` / `Link.Indicator`）。 */
export const Link = Object.assign(LinkTarget, { Root: LinkRoot, Indicator: LinkIndicator })

export { type LinkProps } from './link.tsx'
export { type LinkIndicatorProps } from './link-indicator.tsx'
export { type LinkRootProps } from './link-root.tsx'

export { LinkIndicator, LinkRoot }
