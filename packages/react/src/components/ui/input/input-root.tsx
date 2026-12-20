'use client'

import type { ComponentProps } from 'react'
import { useCallback, useId, useMemo, useRef } from 'react'

import { dataAttr, withTranslations } from '#/components/shared/index.ts'
import { useControllableState } from '#/hooks/index.ts'

import type { InputContextValue } from './context.ts'
import { InputContext } from './context.ts'
import type { RootProps } from './primitives.ts'
import { partAttrs, Root } from './primitives.ts'
import { inputTranslations } from './translations.ts'

interface InputRootImplProps extends RootProps {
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
  /** 最大输入长度；同时供输入框截断与字数统计使用。 */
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
 * Input 根节点：以 {@link useControllableState} 承载值状态（支持 value /
 * defaultValue / onValueChange 受控协议），提供行为上下文（值状态 / input 引用 /
 * 清空动作 / 文案覆盖通道），并注入 root part 样式。
 *
 * @param props - 见 {@link InputRootProps}
 * @returns 带行为上下文的根元素
 * @example
 * <Input.Root size="md">…</Input.Root>
 */
function InputRootImpl({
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
}: InputRootImplProps) {
  const [currentValue, setValue] = useControllableState<string>({
    value,
    defaultValue,
    onChange: onValueChange,
  })
  const inputRef = useRef<HTMLInputElement | null>(null)
  // id 单点解析：props.id 优先（field 机器经 asChild 注入或显式指定），useId 作为默认值；
  // 仅进 context 供 Label/InputInput 关联，root div 不落 id（id 语义专属 input 元素）
  const autoId = useId()
  const resolvedId = id ?? autoId

  const clear = useCallback(() => {
    const el = inputRef.current
    if (!el) return
    // 原生 setter 绕过 React value tracker，使派发的 input 事件被识别为真实变更，
    // 消费者经元素事件（onChange）接入的状态（如表单库）由此同步
    const setNativeValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set
    setNativeValue?.call(el, '')
    el.dispatchEvent(new Event('input', { bubbles: true }))
    setValue('')
    el.focus()
  }, [setValue])

  const ctxValue = useMemo<InputContextValue>(
    () => ({
      value: currentValue,
      setValue,
      inputRef,
      clear,
      id: resolvedId,
      invalid,
      disabled,
      readOnly,
      required,
      maxLength,
    }),
    [currentValue, setValue, clear, resolvedId, invalid, disabled, readOnly, required, maxLength],
  )

  return (
    <InputContext value={ctxValue}>
      <Root
        {...partAttrs.root}
        data-invalid={dataAttr(invalid)}
        data-disabled={dataAttr(disabled)}
        data-readonly={dataAttr(readOnly)}
        {...props}
      />
    </InputContext>
  )
}

/**
 * 提供受控值与状态上下文，是组合形态的入口。
 *
 * @element div
 */
export const InputRoot = withTranslations(InputRootImpl, 'input', inputTranslations, { forward: false })

export interface InputRootProps extends ComponentProps<typeof InputRoot> {}
