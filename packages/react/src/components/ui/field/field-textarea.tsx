'use client'

import type { ComponentProps, ReactElement } from 'react'

import type { TextareaProps } from '../textarea/index.ts'
import { Textarea } from '../textarea/index.ts'
import { Textarea as ArkFieldTextarea } from './primitives.ts'

export interface FieldTextareaProps extends TextareaProps {
  /** 自定义多行输入控件；不传时渲染 `Textarea`。 */
  children?: ReactElement | undefined
}

/**
 * 将 Field 的 id、aria 与状态注入子文本域；默认渲染 `Textarea`。
 *
 * @element none
 */
export function FieldTextarea(props: FieldTextareaProps) {
  const { children, ...rest } = props

  // 组合边界类型桥：asChild 下 rest 由 child（ui/textarea 单节点）消化（variant
  // size 等不落 DOM），ark 原语的 HTML 类型面不适用于本组合
  return (
    <ArkFieldTextarea asChild {...(rest as ComponentProps<typeof ArkFieldTextarea>)}>
      {children ?? <Textarea />}
    </ArkFieldTextarea>
  )
}

FieldTextarea.displayName = 'FieldTextarea'
