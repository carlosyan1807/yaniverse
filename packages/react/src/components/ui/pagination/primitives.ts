'use client'

import { Pagination } from '@ark-ui/react/pagination'
import type { ComponentProps } from 'react'

import { paginationRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext, withTranslations } from '#/components/shared/index.ts'

import { paginationTranslations } from './translations.ts'

export {
  type PaginationAnchorProps,
  PaginationContext,
  type PaginationContextProps,
  type PaginationItemLabelDetails,
  type PaginationPageChangeDetails,
  type PaginationPageSizeChangeDetails,
  type PaginationPageUrlDetails,
  type UsePaginationContext,
  type UsePaginationProps,
  type UsePaginationReturn,
  usePagination,
  usePaginationContext,
} from '@ark-ui/react/pagination'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(paginationRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(Pagination.RootProvider, { styledPart: 'root' })
export const Root = withTranslations(withProvider(Pagination.Root, 'root'), 'pagination', paginationTranslations)
/** @element div */
export const Ellipsis = withContext(Pagination.Ellipsis, 'ellipsis')
export const FirstTrigger = withContext(Pagination.FirstTrigger, 'firstTrigger')
export const Item = withContext(Pagination.Item, 'item')
export const LastTrigger = withContext(Pagination.LastTrigger, 'lastTrigger')
export const NextTrigger = withContext(Pagination.NextTrigger, 'nextTrigger')
export const PrevTrigger = withContext(Pagination.PrevTrigger, 'prevTrigger')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface EllipsisProps extends ComponentProps<typeof Ellipsis> {}
export interface FirstTriggerProps extends ComponentProps<typeof FirstTrigger> {}
export interface ItemProps extends ComponentProps<typeof Item> {}
export interface LastTriggerProps extends ComponentProps<typeof LastTrigger> {}
export interface NextTriggerProps extends ComponentProps<typeof NextTrigger> {}
export interface PrevTriggerProps extends ComponentProps<typeof PrevTrigger> {}

export const partAttrs = createPartAttrs(paginationRecipe, 'pagination')

export interface Translations extends NonNullable<ComponentProps<typeof Pagination.Root>['translations']> {}
