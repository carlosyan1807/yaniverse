'use client'

import type { PortalProps } from '../portal/index.ts'
import { Portal } from '../portal/index.ts'
import type { ContentProps } from './primitives.ts'
import { Content, Positioner } from './primitives.ts'

export interface ComboboxContentProps extends ContentProps {
  portal?: PortalProps
}

/**
 * 内置 Portal。
 *
 * @element div
 */
export function ComboboxContent({ children, portal, ...rest }: ComboboxContentProps) {
  return (
    <Portal portal={portal}>
      <Positioner>
        <Content {...rest}>{children}</Content>
      </Positioner>
    </Portal>
  )
}

ComboboxContent.displayName = 'ComboboxContent'
