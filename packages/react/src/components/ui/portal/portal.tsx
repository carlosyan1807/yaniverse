'use client'

import type { PropsWithChildren } from 'react'

import type { RootProps } from './primitives.ts'
import { Root } from './primitives.ts'

export type PortalProps = RootProps | false | undefined

/**
 * Portal 挂载器，不渲染自身元素。将子内容传送到目标容器；未提供时使用默认挂载点。
 *
 * @element none
 */
export function Portal({ children, portal }: PropsWithChildren<{ portal?: PortalProps }>) {
  return <Root {...(portal === false ? { disabled: true } : portal)}>{children}</Root>
}
