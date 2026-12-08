'use client'

import { injectBuiltin } from '#/components/shared/index.ts'

import type { RootProps } from './primitives.ts'
import { HiddenInput, Root } from './primitives.ts'

export interface SwitchRootProps extends RootProps {}

/**
 * 自动注入隐藏原生输入，用于表单提交与可访问性。
 *
 * @element label
 */
export function SwitchRoot({ asChild, children, ...rest }: SwitchRootProps) {
  const injected = injectBuiltin({ asChild, children, builtin: <HiddenInput />, name: 'SwitchRoot' })

  return (
    <Root {...rest} asChild={injected.asChild}>
      {injected.children}
    </Root>
  )
}

SwitchRoot.displayName = 'SwitchRoot'
