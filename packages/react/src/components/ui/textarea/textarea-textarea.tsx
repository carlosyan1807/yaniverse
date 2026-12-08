'use client'

import type { ChangeEvent } from 'react'
import { useCallback, useEffect } from 'react'

import { ariaAttr, dataAttr } from '#/components/shared/index.ts'
import { useComposedRefs } from '#/hooks/index.ts'

import { useTextareaContext } from './context.ts'
import type { TextareaProps as TextareaPartProps } from './primitives.ts'
import { partAttrs, Textarea } from './primitives.ts'

export interface TextareaTextareaProps extends TextareaPartProps {}

/** @element textarea */
export function TextareaTextarea({ ref, value, defaultValue, onChange, id, ...props }: TextareaTextareaProps) {
  const {
    textareaRef,
    value: ctxValue,
    setValue,
    id: ctxId,
    invalid,
    disabled,
    readOnly,
    required,
  } = useTextareaContext()
  const composedRef = useComposedRefs(textareaRef, ref)

  // 复合直控（元素自有 value）时同步上下文，使 Count/CopyTrigger 感知外部值变更
  useEffect(() => {
    if (value !== undefined) {
      setValue(String(value))
    } else {
      const el = textareaRef.current
      if (el) setValue(el.value)
    }
  }, [value, textareaRef, setValue])

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLTextAreaElement>) => {
      setValue(event.currentTarget.value)
      onChange?.(event)
    },
    [setValue, onChange],
  )

  // 元素自带 defaultValue 时保持非受控（DOM 持值），避免 value/defaultValue 冲突
  const resolvedValue = value !== undefined ? value : defaultValue !== undefined ? undefined : ctxValue

  return (
    <Textarea
      {...partAttrs.textarea}
      data-invalid={dataAttr(invalid)}
      data-disabled={dataAttr(disabled)}
      data-readonly={dataAttr(readOnly)}
      aria-invalid={ariaAttr(invalid)}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      {...props}
      defaultValue={defaultValue}
      id={id ?? ctxId}
      value={resolvedValue}
      ref={composedRef}
      onChange={handleChange}
    />
  )
}

TextareaTextarea.displayName = 'TextareaTextarea'
