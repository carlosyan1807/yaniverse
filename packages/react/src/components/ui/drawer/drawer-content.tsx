'use client'

import type { PortalProps } from '../portal/index.ts'
import { Portal } from '../portal/index.ts'
import type { BackdropProps, ContentProps, PositionerProps } from './primitives.ts'
import { Backdrop, Content, Positioner } from './primitives.ts'

export interface DrawerContentProps extends ContentProps {
  /** 遮罩配置；传 `false` 关闭遮罩。 */
  backdrop?: BackdropProps | false
  /** 定位容器配置。 */
  positioner?: PositionerProps
  /** Portal 配置；不传使用默认挂载点。 */
  portal?: PortalProps
}

/**
 * 内置 Portal、可选遮罩与定位容器。
 *
 * @element div
 */
export function DrawerContent({ children, backdrop, positioner, portal, ...rest }: DrawerContentProps) {
  return (
    <Portal portal={portal}>
      {backdrop !== false && <Backdrop {...(backdrop ?? {})} />}
      <Positioner {...positioner}>
        <Content {...rest}>{children}</Content>
      </Positioner>
    </Portal>
  )
}

DrawerContent.displayName = 'DrawerContent'
