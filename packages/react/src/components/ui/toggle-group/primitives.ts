'use client'

import { ToggleGroup } from '@ark-ui/react/toggle-group'
import type { ComponentProps } from 'react'

import { toggleGroupRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

export {
  ToggleGroupContext,
  type ToggleGroupContextProps,
  type ToggleGroupValueChangeDetails,
  type UseToggleGroupContext,
  type UseToggleGroupProps,
  type UseToggleGroupReturn,
  useToggleGroup,
  useToggleGroupContext,
} from '@ark-ui/react/toggle-group'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(toggleGroupRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(ToggleGroup.RootProvider, { styledPart: 'root' })
/** @element div */
export const Root = withProvider(ToggleGroup.Root, 'root')
/** @element button */
export const Item = withContext(ToggleGroup.Item, 'item')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface ItemProps extends ComponentProps<typeof Item> {}

export const partAttrs = createPartAttrs(toggleGroupRecipe, 'toggle-group')
