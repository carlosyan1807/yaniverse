'use client'

import { dataAttr, getLimitState, useRootTranslations } from '#/components/shared/index.ts'

import { useInputContext } from './context.ts'
import type { CountProps } from './primitives.ts'
import { Count, partAttrs } from './primitives.ts'
import { inputTranslations } from './translations.ts'

export interface InputCountProps extends CountProps {
  /** 显示用上限；未传时使用输入框的 `maxLength`。 */
  maxLength?: number | undefined
}

/** @element div */

export function InputCount({ maxLength: explicitMaxLength, ...props }: InputCountProps) {
  const { value, maxLength: ctxMaxLength } = useInputContext()
  const translations = useRootTranslations('input', inputTranslations)
  // 上限解析：显式 prop > context（=内层原生 maxLength 路由）>> 无上限（仅报数不判定超限）
  const effectiveMaxLength = explicitMaxLength ?? ctxMaxLength
  const { length, exceeded } = getLimitState(value.length, effectiveMaxLength)

  return (
    <Count {...partAttrs.count} aria-hidden="true" data-exceeded={dataAttr(exceeded)} {...props}>
      {translations.count({ length, maxLength: effectiveMaxLength })}
    </Count>
  )
}

InputCount.displayName = 'InputCount'
