'use client'

import type { ReactNode } from 'react'

import { withoutAsChild } from '#/components/shared/index.ts'

import { FieldInput } from './field-input.tsx'
import type { RootProps } from './primitives.ts'
import { ErrorText, HelperText, Label, Root } from './primitives.ts'

export interface FieldProps extends Omit<RootProps, 'asChild'> {
  /** 标签文案；不传时不渲染标签。 */
  label?: ReactNode | undefined
  /** 填写说明文案。 */
  hint?: ReactNode | undefined
  /** 错误文案；仅在字段无效时显示。 */
  error?: ReactNode | undefined
}

/**
 * 组合标签、输入控件、说明与错误文本。
 *
 * @element div
 */
export function Field(props: FieldProps) {
  const { label, hint, error, children, ...rest } = withoutAsChild(props)
  return (
    <Root {...rest}>
      {label && <Label>{label}</Label>}
      {children ?? <FieldInput />}
      {hint && <HelperText>{hint}</HelperText>}
      {error && <ErrorText>{error}</ErrorText>}
    </Root>
  )
}

Field.displayName = 'Field'
