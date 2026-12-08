'use client'

import type { ComponentProps } from 'react'

import { withTranslations } from '#/components/shared/index.ts'

import type { RootProps } from './primitives.ts'
import { partAttrs, Root } from './primitives.ts'
import { tableTranslations } from './translations.ts'

function TableRootImpl(props: RootProps) {
  return <Root {...partAttrs.root} {...props} />
}

/**
 * 提供表壳、圆角与内边距；`translations` 供子件读取文案。
 *
 * @element div
 */
export const TableRoot = withTranslations(TableRootImpl, 'table', tableTranslations, { forward: false })
export interface TableRootProps extends ComponentProps<typeof TableRoot> {}
