'use client'

import { dataAttr, getLimitState, useRootTranslations } from '#/components/shared/index.ts'

import { useTextareaContext } from './context.ts'
import type { CountProps } from './primitives.ts'
import { Count, partAttrs } from './primitives.ts'
import { textareaTranslations } from './translations.ts'

export interface TextareaCountProps extends CountProps {
  /** 显示用上限；未传时使用多行输入框的 `maxLength`。 */
  maxLength?: number | undefined
}

/**
 * 浮于输入区右下，不占布局。
 *
 * @element div
 */
export function TextareaCount({ maxLength: explicitMaxLength, ...props }: TextareaCountProps) {
  const { value, maxLength: ctxMaxLength } = useTextareaContext()
  const translations = useRootTranslations('textarea', textareaTranslations)
  // 上限解析：显式 prop > context（=内层原生 maxLength 路由）>> 无上限（仅报数不判定超限）
  const effectiveMaxLength = explicitMaxLength ?? ctxMaxLength
  const { length, exceeded } = getLimitState(value.length, effectiveMaxLength)

  return (
    <Count {...partAttrs.count} aria-hidden="true" data-exceeded={dataAttr(exceeded)} {...props}>
      {translations.count({ length, maxLength: effectiveMaxLength })}
    </Count>
  )
}

TextareaCount.displayName = 'TextareaCount'
