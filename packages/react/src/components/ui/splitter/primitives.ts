'use client'

import { ark } from '@ark-ui/react/factory'
import { Splitter } from '@ark-ui/react/splitter'
import type { ComponentProps } from 'react'

import { splitterRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

export {
  getSplitterLayout,
  SplitterContext,
  type SplitterContextProps,
  type SplitterExpandCollapseDetails,
  type SplitterPanelData,
  type SplitterResizeDetails,
  type SplitterResizeEndDetails,
  type UseSplitterContext,
  type UseSplitterProps,
  type UseSplitterReturn,
  useSplitter,
  useSplitterContext,
} from '@ark-ui/react/splitter'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(splitterRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(Splitter.RootProvider, { styledPart: 'root' })
/** @element div */
export const Root = withProvider(Splitter.Root, 'root')
/** @element div */
export const Panel = withContext(Splitter.Panel, 'panel')
export const ResizeTrigger = withContext(Splitter.ResizeTrigger, 'resizeTrigger')
/** @element div */
export const ResizeTriggerIndicator = withContext(Splitter.ResizeTriggerIndicator, 'resizeTriggerIndicator')
export const ResizeTriggerSeparator = withContext(ark.div, 'resizeTriggerSeparator')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface PanelProps extends ComponentProps<typeof Panel> {}
export interface ResizeTriggerProps extends ComponentProps<typeof ResizeTrigger> {}
export interface ResizeTriggerIndicatorProps extends ComponentProps<typeof ResizeTriggerIndicator> {}
export interface ResizeTriggerSeparatorProps extends ComponentProps<typeof ResizeTriggerSeparator> {}

export const partAttrs = createPartAttrs(splitterRecipe, 'splitter')
