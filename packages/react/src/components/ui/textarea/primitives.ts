'use client'

import { ark } from '@ark-ui/react/factory'
import type { ComponentProps } from 'react'

import { textareaRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

/** Textarea primitives：recipe part 的薄绑定（root / label / control / textarea / copyTrigger / count）。无行为语义。 */
const { withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(textareaRecipe, {
  name: 'Textarea',
})

export interface RootProps extends ComponentProps<typeof Root> {}
export interface LabelProps extends ComponentProps<typeof Label> {}
export interface ControlProps extends ComponentProps<typeof Control> {}
export interface TextareaProps extends ComponentProps<typeof Textarea> {}
export interface CopyTriggerProps extends ComponentProps<typeof CopyTrigger> {}
export interface CountProps extends ComponentProps<typeof Count> {}

export const Root = withProvider(ark.div, 'root')

export const Label = withContext(ark.label, 'label')

export const Control = withContext(ark.div, 'control')

export const Textarea = withContext(ark.textarea, 'textarea')

export const CopyTrigger = withContext(ark.button, 'copyTrigger')

export const Count = withContext(ark.div, 'count')

export const partAttrs = createPartAttrs(textareaRecipe, 'textarea')

export { usePartProps, useStyleContext }
