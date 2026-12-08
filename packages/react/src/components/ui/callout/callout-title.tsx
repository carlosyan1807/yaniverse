'use client'

import type { TitleProps } from './primitives.ts'
import { partAttrs, Title } from './primitives.ts'

export interface CalloutTitleProps extends TitleProps {}

/** @element h5 */
export function CalloutTitle(props: CalloutTitleProps) {
  return <Title {...partAttrs.title} {...props} />
}

CalloutTitle.displayName = 'CalloutTitle'
