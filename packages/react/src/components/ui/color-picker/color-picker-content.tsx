'use client'

import type { PortalProps } from '../portal/index.ts'
import { Portal } from '../portal/index.ts'
import type { ContentProps } from './primitives.ts'
import { Content, Positioner } from './primitives.ts'

export interface ColorPickerContentProps extends ContentProps {
  portal?: PortalProps
}

/**
 * 内置 Portal。
 *
 * @element div
 */
export function ColorPickerContent({ children, portal, ...rest }: ColorPickerContentProps) {
  return (
    <Portal portal={portal}>
      <Positioner>
        <Content {...rest}>{children}</Content>
      </Positioner>
    </Portal>
  )
}

ColorPickerContent.displayName = 'ColorPickerContent'
