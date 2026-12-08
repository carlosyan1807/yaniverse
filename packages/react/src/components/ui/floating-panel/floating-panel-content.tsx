'use client'

import type { PortalProps } from '../portal/index.ts'
import { Portal } from '../portal/index.ts'
import type { ContentProps } from './primitives.ts'
import { Content, Positioner } from './primitives.ts'

export interface FloatingPanelContentProps extends ContentProps {
  /** Portal 配置；不传使用默认挂载点。 */
  portal?: PortalProps
}

/**
 * 内置 Portal 与定位容器。
 *
 * @element div
 */
export function FloatingPanelContent({ children, portal, ...rest }: FloatingPanelContentProps) {
  return (
    <Portal portal={portal}>
      <Positioner>
        <Content {...rest}>{children}</Content>
      </Positioner>
    </Portal>
  )
}

FloatingPanelContent.displayName = 'FloatingPanelContent'
