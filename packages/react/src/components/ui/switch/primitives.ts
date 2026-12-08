'use client'

import { Switch } from '@ark-ui/react/switch'
import type { ComponentProps } from 'react'

import { switchRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

export {
  type SwitchCheckedChangeDetails,
  SwitchContext,
  type SwitchContextProps,
  SwitchHiddenInput as HiddenInput,
  type SwitchHiddenInputBaseProps,
  type SwitchHiddenInputProps as HiddenInputProps,
  type UseSwitchContext,
  type UseSwitchProps,
  type UseSwitchReturn,
  useSwitch,
  useSwitchContext,
} from '@ark-ui/react/switch'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(switchRecipe)

export { usePartProps, useStyleContext }

/** @element label */
export const RootProvider = withRootProvider(Switch.RootProvider, { styledPart: 'root' })
export const Root = withProvider(Switch.Root, 'root')
/** @element span */
export const Control = withContext(Switch.Control, 'control')
/** @element span */
export const Label = withContext(Switch.Label, 'label')
/** @element span */
export const Thumb = withContext(Switch.Thumb, 'thumb')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface ControlProps extends ComponentProps<typeof Control> {}
export interface LabelProps extends ComponentProps<typeof Label> {}
export interface ThumbProps extends ComponentProps<typeof Thumb> {}

export const partAttrs = createPartAttrs(switchRecipe, 'switch')
