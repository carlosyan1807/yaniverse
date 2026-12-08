'use client'

import type { ChangeEvent } from 'react'
import { useCallback, useEffect } from 'react'

import { ariaAttr, dataAttr } from '#/components/shared/index.ts'
import { useComposedRefs } from '#/hooks/index.ts'

import { useInputContext } from './context.ts'
import type { InputProps as InputPartProps } from './primitives.ts'
import { Input, partAttrs } from './primitives.ts'

export interface InputInputProps extends InputPartProps {}

/** @element input */
export function InputInput({ ref, value, defaultValue, onChange, id, ...props }: InputInputProps) {
  const { inputRef, value: ctxValue, setValue, id: ctxId, invalid, disabled, readOnly, required } = useInputContext()
  const composedRef = useComposedRefs(inputRef, ref)

  // 复合直控（元素自有 value）时同步上下文，使 ClearTrigger 等感知外部值变更
  useEffect(() => {
    if (value !== undefined) {
      setValue(String(value))
    } else {
      const el = inputRef.current
      if (el) setValue(el.value)
    }
  }, [value, inputRef, setValue])

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      setValue(event.currentTarget.value)
      onChange?.(event)
    },
    [setValue, onChange],
  )

  // 元素自带 defaultValue 时保持非受控（DOM 持值），避免 value/defaultValue 冲突
  const resolvedValue = value !== undefined ? value : defaultValue !== undefined ? undefined : ctxValue

  return (
    <Input
      {...partAttrs.input}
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

InputInput.displayName = 'InputInput'
