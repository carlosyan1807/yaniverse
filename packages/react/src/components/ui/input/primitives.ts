'use client'

import { ark } from '@ark-ui/react/factory'
import type { ComponentProps } from 'react'

import { inputRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

/** Input primitives：recipe part 的薄绑定（root / label / leading / control / input / clearTrigger / copyTrigger / trailing）。无行为语义。 */
const { withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(inputRecipe, { name: 'Input' })

export interface RootProps extends ComponentProps<typeof Root> {}
export interface LeadingProps extends ComponentProps<typeof Leading> {}
export interface LabelProps extends ComponentProps<typeof Label> {}
export interface ControlProps extends ComponentProps<typeof Control> {}
export interface InputProps extends ComponentProps<typeof Input> {}
export interface ClearTriggerProps extends ComponentProps<typeof ClearTrigger> {}
export interface CopyTriggerProps extends ComponentProps<typeof CopyTrigger> {}
export interface CountProps extends ComponentProps<typeof Count> {}
export interface TrailingProps extends ComponentProps<typeof Trailing> {}

export const Root = withProvider(ark.div, 'root')

export const Leading = withContext(ark.div, 'leading')

export const Label = withContext(ark.label, 'label')

export const Control = withContext(ark.div, 'control')

export const Input = withContext(ark.input, 'input', ['size'] as const)

export const ClearTrigger = withContext(ark.button, 'clearTrigger')

export const CopyTrigger = withContext(ark.button, 'copyTrigger')

export const Count = withContext(ark.div, 'count')
export const Trailing = withContext(ark.div, 'trailing')

export const partAttrs = createPartAttrs(inputRecipe, 'input')

export { usePartProps, useStyleContext }
