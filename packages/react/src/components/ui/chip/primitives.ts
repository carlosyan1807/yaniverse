'use client'

import { ark } from '@ark-ui/react/factory'
import type { ComponentProps } from 'react'

import { chipRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

/** Chip primitives：recipe part 的薄绑定（root / label / closeTrigger）。无行为语义。 */
const { withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(chipRecipe, { name: 'Chip' })

export const Root = withProvider(ark.div, 'root')

export const Label = withContext(ark.span, 'label')

export const CloseTrigger = withContext(ark.button, 'closeTrigger')

export const partAttrs = createPartAttrs(chipRecipe, 'chip')

export { usePartProps, useStyleContext }

export interface RootProps extends ComponentProps<typeof Root> {}

export interface LabelProps extends ComponentProps<typeof Label> {}

export interface CloseTriggerProps extends ComponentProps<typeof CloseTrigger> {}
