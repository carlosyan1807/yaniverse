'use client'

import { injectBuiltin } from '#/components/shared/index.ts'

import type { RootProps } from './primitives.ts'
import { HiddenInput, Root } from './primitives.ts'

export interface FileUploadRootProps extends RootProps {}

/** @element div */
export function FileUploadRoot({ asChild, children, ...rest }: FileUploadRootProps) {
  const injected = injectBuiltin({ asChild, children, builtin: <HiddenInput />, name: 'FileUploadRoot' })

  return (
    <Root {...rest} asChild={injected.asChild}>
      {injected.children}
    </Root>
  )
}

FileUploadRoot.displayName = 'FileUploadRoot'
