'use client'

import { injectBuiltin } from '#/components/shared/index.ts'

import type { RootProps } from './primitives.ts'
import { HiddenInput, Root } from './primitives.ts'

export interface AngleSliderRootProps extends RootProps {}

/** @element div */
export function AngleSliderRoot({ asChild, children, ...rest }: AngleSliderRootProps) {
  const injected = injectBuiltin({ asChild, children, builtin: <HiddenInput />, name: 'AngleSliderRoot' })

  return (
    <Root {...rest} asChild={injected.asChild}>
      {injected.children}
    </Root>
  )
}

AngleSliderRoot.displayName = 'AngleSliderRoot'
