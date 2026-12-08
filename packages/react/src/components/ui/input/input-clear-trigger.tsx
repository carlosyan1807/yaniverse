'use client'

import type { MouseEvent } from 'react'
import { useCallback } from 'react'

import { IconX } from '#/components/icons/index.ts'
import { dataAttr, useRootTranslations } from '#/components/shared/index.ts'

import { useInputContext } from './context.ts'
import type { ClearTriggerProps } from './primitives.ts'
import { ClearTrigger, partAttrs } from './primitives.ts'
import { inputTranslations } from './translations.ts'

export interface InputClearTriggerProps extends ClearTriggerProps {}

/**
 * 有值时显示，点击清空输入并回焦。
 *
 * @element button
 */
export function InputClearTrigger({ children, onClick, disabled, ...props }: InputClearTriggerProps) {
  const { value, clear, disabled: ctxDisabled, readOnly: ctxReadOnly } = useInputContext()
  const translations = useRootTranslations('input', inputTranslations)

  // 含推导的禁用态（zag trigger 同构：原生 disabled 拦行为 + data-disabled 给 CSS 变体）；
  // readOnly 拦清空（改值行为），invalid 不落 trigger 面（aria-invalid 归 input 元素）
  const isDisabled = disabled ?? (ctxDisabled || ctxReadOnly)

  const handleClick = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      clear()
      onClick?.(event)
    },
    [clear, onClick],
  )

  if (value === '') return null

  return (
    <ClearTrigger
      {...partAttrs.clearTrigger}
      type="button"
      aria-label={translations.clearTrigger}
      data-disabled={dataAttr(isDisabled)}
      data-readonly={dataAttr(ctxReadOnly)}
      disabled={isDisabled}
      {...props}
      onClick={handleClick}>
      {children ?? <IconX className="size-4" />}
    </ClearTrigger>
  )
}

InputClearTrigger.displayName = 'InputClearTrigger'
