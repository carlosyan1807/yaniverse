'use client'

import type { DescriptionProps } from './primitives.ts'
import { Description, partAttrs } from './primitives.ts'

export interface CalloutDescriptionProps extends DescriptionProps {}

/** @element p */
export function CalloutDescription(props: CalloutDescriptionProps) {
  return <Description {...partAttrs.description} {...props} />
}

CalloutDescription.displayName = 'CalloutDescription'
