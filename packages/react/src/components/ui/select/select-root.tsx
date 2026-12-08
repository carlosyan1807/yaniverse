'use client'

import { injectBuiltin } from '#/components/shared/index.ts'

import type { CollectionItem, RootProps } from './primitives.ts'
import { HiddenSelect, Root } from './primitives.ts'
export interface SelectRootProps<T extends CollectionItem = CollectionItem> extends RootProps<T> {}

/**
 * 自动输出隐藏的原生 `<select>`，用于表单提交与可访问名；不能关闭。
 *
 * @element div
 */
export function SelectRoot<T extends CollectionItem = CollectionItem>({
  asChild,
  children,
  ...rest
}: SelectRootProps<T>) {
  const injected = injectBuiltin({ asChild, children, builtin: <HiddenSelect />, name: 'SelectRoot' })

  return (
    <Root {...rest} asChild={injected.asChild}>
      {injected.children}
    </Root>
  )
}

SelectRoot.displayName = 'SelectRoot'
