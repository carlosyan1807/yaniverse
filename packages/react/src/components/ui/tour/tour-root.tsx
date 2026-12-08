'use client'

import type { PortalProps } from '../portal/index.ts'
import { Portal } from '../portal/index.ts'
import type { BackdropProps, RootProps, SpotlightProps } from './primitives.ts'
import { Backdrop, Root, Spotlight } from './primitives.ts'

export interface TourRootProps extends RootProps {
  backdrop?: BackdropProps | false
  spotlight?: SpotlightProps | false
  portal?: PortalProps
}

/**
 * 接收 tour 实例并提供上下文。
 *
 * @element none
 */
export function TourRoot({ children, backdrop, spotlight, portal, ...rest }: TourRootProps) {
  return (
    <Root {...rest}>
      <Portal portal={portal}>
        {children}
        {backdrop !== false && <Backdrop {...(backdrop ?? {})} />}
        {spotlight !== false && <Spotlight {...(spotlight ?? {})} />}
      </Portal>
    </Root>
  )
}

TourRoot.displayName = 'TourRoot'
