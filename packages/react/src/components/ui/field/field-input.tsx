'use client'

import type { ComponentProps, ReactElement } from 'react'

import type { InputProps } from '../input/index.ts'
import { Input } from '../input/index.ts'
import { Input as ArkFieldInput } from './primitives.ts'

export interface FieldInputProps extends InputProps {
  /** 自定义输入控件；不传时渲染 `Input`。 */
  children?: ReactElement | undefined
}

/**
 * 将 Field 的 id、aria 与状态注入子输入控件；默认渲染 `Input`。
 *
 * @element none
 */
export function FieldInput(props: FieldInputProps) {
  const { children, ...rest } = props

  // 组合边界类型桥：asChild 下 rest 由 child（ui/input 单节点）消化（variant
  // size 等不落 DOM），ark 原语的 HTML 类型面（size: number）不适用于本组合
  return (
    <ArkFieldInput asChild {...(rest as ComponentProps<typeof ArkFieldInput>)}>
      {children ?? <Input />}
    </ArkFieldInput>
  )
}
FieldInput.displayName = 'FieldInput'
