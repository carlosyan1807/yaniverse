'use client'

import type { ReactNode } from 'react'

import { withoutAsChild } from '#/components/shared/index.ts'

import type { RootProps } from './primitives.ts'
import { ErrorText, HelperText, Legend, Root } from './primitives.ts'

export interface FieldsetProps extends Omit<RootProps, 'asChild'> {
  /** 图例文案；不传时不渲染。 */
  legend?: ReactNode | undefined
  /** 组级说明文案，显示在图例之后、字段之前；不传时不渲染。 */
  hint?: ReactNode | undefined
  /** 错误文案；仅在组无效时显示。 */
  error?: ReactNode | undefined
}

/**
 * 组合图例、组级说明、字段内容与错误文本。
 *
 * `children` 放置任意字段；`hint` 为组级先导说明，位于图例之后、字段之前。
 *
 * @element fieldset
 */
export function Fieldset(props: FieldsetProps) {
  const { legend, hint, error, children, ...rest } = withoutAsChild(props)
  return (
    <Root {...rest}>
      {legend && <Legend>{legend}</Legend>}
      {hint && <HelperText>{hint}</HelperText>}
      {children}
      {error && <ErrorText>{error}</ErrorText>}
    </Root>
  )
}

Fieldset.displayName = 'Fieldset'
