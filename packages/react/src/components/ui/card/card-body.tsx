'use client'

import type { BodyProps } from './primitives.ts'
import { Body, partAttrs } from './primitives.ts'

export interface CardBodyProps extends BodyProps {}

/** @element div */
export function CardBody(props: CardBodyProps) {
  return <Body {...partAttrs.body} {...props} />
}

CardBody.displayName = 'CardBody'
