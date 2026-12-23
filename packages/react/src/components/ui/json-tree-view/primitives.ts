'use client'

import { JsonTreeView } from '@ark-ui/react/json-tree-view'
import type { ComponentProps } from 'react'

import { jsonTreeViewRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

export {
  type UseJsonTreeViewProps,
  type UseJsonTreeViewReturn,
  useJsonTreeView,
} from '@ark-ui/react/json-tree-view'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(jsonTreeViewRecipe)

export { usePartProps, useStyleContext }

/** @element div */
export const RootProvider = withRootProvider(JsonTreeView.RootProvider, { styledPart: 'root' })
/** @element div */
export const Root = withProvider(JsonTreeView.Root, 'root')
/** @element div */
export const Tree = withContext(JsonTreeView.Tree, 'tree')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface TreeProps extends ComponentProps<typeof Tree> {}

export const partAttrs = createPartAttrs(jsonTreeViewRecipe, 'json-tree-view')

export type Translations = NonNullable<ComponentProps<typeof JsonTreeView.Root>['translations']>
