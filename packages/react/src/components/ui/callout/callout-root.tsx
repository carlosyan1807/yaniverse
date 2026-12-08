'use client'

import type { RootProps } from './primitives.ts'
import { partAttrs, Root } from './primitives.ts'

export interface CalloutRootProps extends RootProps {}

/** @element div */
export function CalloutRoot(props: CalloutRootProps) {
  return <Root {...partAttrs.root} {...props} />
}

CalloutRoot.displayName = 'CalloutRoot'
