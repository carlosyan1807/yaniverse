'use client'

import type { ReactNode } from 'react'

import type { PortalProps } from '../portal/index.ts'
import { Portal } from '../portal/index.ts'
import type { ContentProps } from './primitives.ts'
import { Content, Positioner } from './primitives.ts'
import { SelectEmpty } from './select-empty.tsx'
export interface SelectContentProps extends ContentProps {
  /** Portal 配置；默认挂载到 body。 */
  portal?: PortalProps
  /** 空集空态文案；不传时保持空白。 */
  empty?: ReactNode
}

/**
 * 默认经 Portal 渲染；集合为空时可用 `empty` 显示空态。
 *
 * @element div
 */
export function SelectContent({ children, portal, empty, ...rest }: SelectContentProps) {
  return (
    <Portal portal={portal}>
      <Positioner>
        <Content {...rest}>
          {empty != null && <SelectEmpty>{empty}</SelectEmpty>}
          {children}
        </Content>
      </Positioner>
    </Portal>
  )
}

SelectContent.displayName = 'SelectContent'
