'use client'

import { injectBuiltin } from '#/components/shared/index.ts'

import type { RootProps } from './primitives.ts'
import { HiddenInput, Root } from './primitives.ts'

export interface PinInputRootProps extends RootProps {}

/** @element div */
export function PinInputRoot({ asChild, children, ...rest }: PinInputRootProps) {
  const injected = injectBuiltin({ asChild, children, builtin: <HiddenInput />, name: 'PinInputRoot' })

  return (
    <Root {...rest} asChild={injected.asChild}>
      {injected.children}
    </Root>
  )
}

PinInputRoot.displayName = 'PinInputRoot'
