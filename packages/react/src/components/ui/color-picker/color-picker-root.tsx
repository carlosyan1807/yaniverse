'use client'

import { injectBuiltin } from '#/components/shared/index.ts'

import type { RootProps } from './primitives.ts'
import { HiddenInput, Root } from './primitives.ts'

export interface ColorPickerRootProps extends RootProps {}

/** @element div */
export function ColorPickerRoot({ asChild, children, ...rest }: ColorPickerRootProps) {
  const injected = injectBuiltin({ asChild, children, builtin: <HiddenInput />, name: 'ColorPickerRoot' })

  return (
    <Root {...rest} asChild={injected.asChild}>
      {injected.children}
    </Root>
  )
}

ColorPickerRoot.displayName = 'ColorPickerRoot'
