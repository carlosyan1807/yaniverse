'use client'

import type { StyleProviderProps } from './primitives.ts'
import { StyleProvider } from './primitives.ts'

export interface ItemContentProviderProps extends StyleProviderProps {}

/** @element none */
export function ItemContentProvider(props: ItemContentProviderProps) {
  return <StyleProvider {...props} />
}
