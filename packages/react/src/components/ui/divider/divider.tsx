'use client'

import { withoutAsChild } from '#/components/shared/index.ts'

import { DividerContent } from './divider-content.tsx'
import { DividerRoot } from './divider-root.tsx'
import type { RootProps } from './primitives.ts'

export interface DividerProps extends Omit<RootProps, 'asChild'> {}

/**
 * 支持方向、线型与中缝内容，默认 `role="separator"`。
 *
 * @element div
 */
export function Divider(props: DividerProps) {
  const { children, orientation = 'horizontal', ...rest } = withoutAsChild(props)
  return (
    <DividerRoot role="separator" orientation={orientation} aria-orientation={orientation} {...rest}>
      {children != null && <DividerContent>{children}</DividerContent>}
    </DividerRoot>
  )
}

Divider.displayName = 'Divider'
