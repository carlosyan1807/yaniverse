'use client'

import { ark } from '@ark-ui/react/factory'
import type { ComponentProps } from 'react'

import { inputGroupRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

/** InputGroup primitives：recipe part 的薄绑定（root 持框容器 / addon 外层装饰位）。无行为语义。 */
const { withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(inputGroupRecipe, {
  name: 'InputGroup',
})

export const Root = withProvider(ark.div, 'root')

export const Addon = withContext(ark.div, 'addon')

export const partAttrs = createPartAttrs(inputGroupRecipe, 'input-group')

export { usePartProps, useStyleContext }

export interface RootProps extends ComponentProps<typeof Root> {}

export interface AddonProps extends ComponentProps<typeof Addon> {}
