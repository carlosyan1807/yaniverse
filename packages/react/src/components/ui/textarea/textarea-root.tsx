'use client'

import type { ComponentProps } from 'react'
import { useId, useMemo, useRef } from 'react'

import { dataAttr, withTranslations } from '#/components/shared/index.ts'
import { useControllableState } from '#/hooks/index.ts'

import type { TextareaContextValue } from './context.ts'
import { TextareaContext } from './context.ts'
import type { RootProps } from './primitives.ts'
import { partAttrs, Root } from './primitives.ts'
import { textareaTranslations } from './translations.ts'

interface TextareaRootImplProps extends RootProps {
  /** 受控值。传入后由外部完全决定，变化经 {@link onValueChange} 回调。 */
  value?: string | undefined
  /**
   * 非受控初始值；受控模式下忽略。
   *
   * @defaultValue `''`
   */
  defaultValue?: string | undefined
  /** 值变化回调；受控与非受控模式均触发。 */
  onValueChange?: ((value: string) => void) | undefined
  /** 最大输入长度；同时供文本域截断与字数统计使用。 */
  maxLength?: number | undefined
  /** 无效态。 */
  invalid?: boolean | undefined
  /** 禁用态。 */
  disabled?: boolean | undefined
  /** 只读态；禁止修改，但允许复制。 */
  readOnly?: boolean | undefined
  /** 必填态。 */
  required?: boolean | undefined
}

/**
 * Textarea 根节点：以 {@link useControllableState} 承载值状态（支持 value /
 * defaultValue / onValueChange 受控协议），提供行为上下文（值状态 / textarea
 * 引用 / id / 文案覆盖通道），并注入 root part 样式。对标 `InputRoot`，减去 clear 动作。
 *
 * @param props - 见 {@link TextareaRootProps}
 * @returns 带行为上下文的根元素
 * @example
 * <Textarea.Root size="md">…</Textarea.Root>
 */
function TextareaRootImpl({
  value,
  defaultValue = '',
  onValueChange,
  id,
  invalid,
  disabled,
  readOnly,
  required,
  maxLength,
  ...props
}: TextareaRootImplProps) {
  const [currentValue, setValue] = useControllableState<string>({
    value,
    defaultValue,
    onChange: onValueChange,
  })
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)
  // id 单点解析：props.id 优先（field 机器经 asChild 注入或显式指定），useId 作为默认值；
  // 仅进 context 供 Label/Textarea 关联，root div 不落 id（id 语义专属 textarea 元素）
  const autoId = useId()
  const resolvedId = id ?? autoId

  const ctxValue = useMemo<TextareaContextValue>(
    () => ({
      value: currentValue,
      setValue,
      textareaRef,
      id: resolvedId,
      invalid,
      disabled,
      readOnly,
      required,
      maxLength,
    }),
    [currentValue, setValue, resolvedId, invalid, disabled, readOnly, required, maxLength],
  )

  return (
    <TextareaContext value={ctxValue}>
      <Root
        {...partAttrs.root}
        data-invalid={dataAttr(invalid)}
        data-disabled={dataAttr(disabled)}
        data-readonly={dataAttr(readOnly)}
        {...props}
      />
    </TextareaContext>
  )
}

/**
 * 提供受控值与状态上下文，是组合形态的入口。
 *
 * @element div
 */
export const TextareaRoot = withTranslations(TextareaRootImpl, 'textarea', textareaTranslations, { forward: false })

export interface TextareaRootProps extends ComponentProps<typeof TextareaRoot> {}
