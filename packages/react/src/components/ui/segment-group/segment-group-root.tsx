'use client'

import type { RootProps } from './primitives.ts'
import { Root } from './primitives.ts'

export interface SegmentGroupRootProps extends RootProps {}

/**
 * 默认横排；底色与滑块由 `SegmentGroupList` 提供。
 *
 * @element div
 */
export function SegmentGroupRoot({ children, orientation = 'horizontal', ...rest }: SegmentGroupRootProps) {
  // zag 机器默认纵向（复用 radio-group 语义）；分段控件主流横排，封装层默认翻转为 horizontal。
  return (
    <Root orientation={orientation} {...rest}>
      {children}
    </Root>
  )
}

SegmentGroupRoot.displayName = 'SegmentGroupRoot'
