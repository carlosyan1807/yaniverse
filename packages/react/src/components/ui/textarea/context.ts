'use client'

import type { RefObject } from 'react'

import { createContext } from '#/utils/create-context.ts'

/** Textarea 部件间共享的行为上下文值（对标 ui/input，减去 clear：多行清空非惯用） */
export interface TextareaContextValue {
  /** 当前输入值（受控时以 value prop 为准，非受控经 onChange 上报） */
  value: string
  /** 上报当前值，由 Textarea 部件调用 */
  setValue: (value: string) => void
  /** 内层 textarea 元素 id（props.id 优先，useId 兜底；Root 单点解析，Label/Textarea 消费） */
  id: string
  /** 内层 textarea 元素引用，供 CopyTrigger 读值（Count 读 value） */
  textareaRef: RefObject<HTMLTextAreaElement | null>
  /** 无效态：textarea 落 `aria-invalid`，全员 `data-invalid` 广播（field 机器注入链并存，显式 props 优先） */
  invalid?: boolean | undefined
  /** 禁用态：textarea 落原生 `disabled`，全员 `data-disabled` 广播 */
  disabled?: boolean | undefined
  /** 只读态：textarea 落原生 `readOnly`，全员 `data-readonly` 广播；复制（读行为）照常可用 */
  readOnly?: boolean | undefined
  /** 必填态：textarea 落原生 `required`（ARIA 语义经原生映射）；仅 label 落 `data-required`（zag 对齐） */
  required?: boolean | undefined
  /**
   * 截断上限（context 共享面）：来源为内层 textarea 的原生 `maxLength`（完全体/Root 传一次，
   * 两用——原生截断 attr + 部件读取）。Count 缺省随此值，软限/漂移上限才显式覆盖。
   */
  maxLength?: number | undefined
}

export const [TextareaContext, useTextareaContext] = createContext<TextareaContextValue>({
  name: 'TextareaContext',
})
