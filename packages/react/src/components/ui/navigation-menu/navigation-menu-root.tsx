'use client'

import type { RootProps, ViewportPositionerProps } from './primitives.ts'
import { Root, Viewport, ViewportPositioner } from './primitives.ts'

export interface NavigationMenuRootProps extends RootProps {
  viewportPositioner?: ViewportPositionerProps | false
}

/** @element nav */
export function NavigationMenuRoot({ children, viewportPositioner = false, ...rest }: NavigationMenuRootProps) {
  return (
    <Root {...rest}>
      {children}
      {viewportPositioner !== false && (
        <ViewportPositioner {...viewportPositioner}>
          <Viewport />
        </ViewportPositioner>
      )}
    </Root>
  )
}

NavigationMenuRoot.displayName = 'NavigationMenuRoot'
