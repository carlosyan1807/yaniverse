'use client'

import type { PortalProps } from '../portal/index.ts'
import { Portal } from '../portal/index.ts'
import type { ContentProps } from './primitives.ts'
import { Content, Positioner } from './primitives.ts'

export interface DatePickerContentProps extends ContentProps {
  portal?: PortalProps
}

/**
 * 内置 Portal。
 *
 * @element div
 */
export function DatePickerContent({ children, portal, ...rest }: DatePickerContentProps) {
  return (
    <Portal portal={portal}>
      <Positioner>
        <Content {...rest}>{children}</Content>
      </Positioner>
    </Portal>
  )
}

DatePickerContent.displayName = 'DatePickerContent'
