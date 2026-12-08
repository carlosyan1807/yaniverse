'use client'

import type { Checkbox } from '@ark-ui/react/checkbox'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'

import type { CheckboxVariantProps } from '@yaniverse/design/recipes'
import { checkboxRecipe } from '@yaniverse/design/recipes'

import { injectBuiltin } from '#/components/shared/index.ts'
import { splitProps } from '#/utils/index.ts'

import { useGroupVariantContext } from './context.ts'
import type { RootProps } from './primitives.ts'
import { HiddenInput, Root } from './primitives.ts'

export type CheckboxRootProps = RootProps &
  ComponentPropsWithoutRef<typeof Checkbox.Root> &
  CheckboxVariantProps & {
    asChild?: boolean
    children?: ReactNode
  }

/**
 * 复选根：内置 HiddenInput + 继承 Group 下发的 variants。
 *
 * 合并序：Group 下发作默认，自身显式传的覆盖；独立使用（无 Group）时走
 * recipe 默认。splitProps 只收真实存在的键，缺席键不会以 undefined 覆盖。
 *
 * `asChild` 下 HiddenInput 不可省（它承载提交值与可访问名），故注入进宿主 children
 * 而非让位；宿主装不下孩子（`<input>` 之类）时降级为默认元素渲染并警告。
 *
 * @element label
 */
export function CheckboxRoot({ asChild, children, ...rest }: CheckboxRootProps) {
  const [ownVariants, restProps] = splitProps(rest, checkboxRecipe.variantKeys)
  const groupVariants = useGroupVariantContext()
  const injected = injectBuiltin({ asChild, children, builtin: <HiddenInput />, name: 'CheckboxRoot' })

  return (
    <Root {...groupVariants} {...ownVariants} {...restProps} asChild={injected.asChild}>
      {injected.children}
    </Root>
  )
}

CheckboxRoot.displayName = 'CheckboxRoot'
