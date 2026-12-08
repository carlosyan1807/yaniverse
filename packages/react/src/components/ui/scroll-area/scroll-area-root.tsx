'use client'

import type { RootProps } from './primitives.ts'
import { Root } from './primitives.ts'

export interface ScrollAreaRootProps extends RootProps {}

/**
 * 作为组合形态入口，承接 recipe 轴与 part 级样式覆盖。
 *
 * 边缘淡出尺寸可经 `--shadow-size` 覆盖。
 *
 * @element div
 */
export function ScrollAreaRoot(props: ScrollAreaRootProps) {
  return <Root {...props} />
}

ScrollAreaRoot.displayName = 'ScrollAreaRoot'
