'use client'

import { Swap } from '@ark-ui/react/swap'
import type { ComponentProps } from 'react'

import { swapRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

export {
  type UseSwapContext,
  type UseSwapProps,
  type UseSwapReturn,
  useSwap,
  useSwapContext,
} from '@ark-ui/react/swap'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(swapRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(Swap.RootProvider, { styledPart: 'root' })
/** @element span */
export const Root = withProvider(Swap.Root, 'root')
/** @element span */
export const Indicator = withContext(Swap.Indicator, 'indicator')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface IndicatorProps extends ComponentProps<typeof Indicator> {}

export const partAttrs = createPartAttrs(swapRecipe, 'swap')
