'use client'

import { Toggle } from '@ark-ui/react/toggle'
import type { ComponentProps } from 'react'

import { toggleRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

export {
  ToggleContext,
  type ToggleContextProps,
  type UseToggleContext,
  type UseToggleProps,
  type UseToggleReturn,
  useToggle,
  useToggleContext,
} from '@ark-ui/react/toggle'

const { withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(toggleRecipe)

export { usePartProps, useStyleContext }

/** @element button */
export const Root = withProvider(Toggle.Root, 'root')
/** @element span */
export const Indicator = withContext(Toggle.Indicator, 'indicator')

export interface RootProps extends ComponentProps<typeof Root> {}
export interface IndicatorProps extends ComponentProps<typeof Indicator> {}

export const partAttrs = createPartAttrs(toggleRecipe, 'toggle')
