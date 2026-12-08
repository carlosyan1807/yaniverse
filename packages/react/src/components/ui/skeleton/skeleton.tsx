import type { RootProps } from './primitives.ts'
import { partAttrs, Root } from './primitives.ts'

export interface SkeletonProps extends RootProps {}

/**
 * 默认 `aria-hidden="true"`。
 *
 * @element div
 */
export function Skeleton(props: SkeletonProps) {
  return <Root {...partAttrs.root} aria-hidden {...props} />
}

Skeleton.displayName = 'Skeleton'
