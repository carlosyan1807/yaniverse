'use client'

import { injectBuiltin } from '#/components/shared/index.ts'

import type { RootProps } from './primitives.ts'
import { HiddenInput, Root } from './primitives.ts'

export interface DateInputRootProps extends RootProps {}

/** @element div */
export function DateInputRoot({ asChild, children, ...rest }: DateInputRootProps) {
  const injected = injectBuiltin({ asChild, children, builtin: <HiddenInput />, name: 'DateInputRoot' })

  return (
    <Root {...rest} asChild={injected.asChild}>
      {injected.children}
    </Root>
  )
}

DateInputRoot.displayName = 'DateInputRoot'
