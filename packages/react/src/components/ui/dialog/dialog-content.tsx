'use client'

import type { PortalProps } from '../portal/index.ts'
import { Portal } from '../portal/index.ts'
import type { BackdropProps, ContentProps } from './primitives.ts'
import { Backdrop, Content, Positioner } from './primitives.ts'

export interface DialogContentProps extends ContentProps {
  /** 遮罩配置；传 `false` 关闭遮罩。 */
  backdrop?: BackdropProps | false
  /** Portal 配置；不传使用默认挂载点。 */
  portal?: PortalProps
}

/**
 * 内置 Portal、可选遮罩与定位容器。
 *
 * @element div
 */
export function DialogContent({ children, backdrop, portal, ...rest }: DialogContentProps) {
  return (
    <Portal portal={portal}>
      {backdrop !== false && <Backdrop {...(backdrop ?? {})} />}
      <Positioner>
        <Content {...rest}>{children}</Content>
      </Positioner>
    </Portal>
  )
}

DialogContent.displayName = 'DialogContent'
