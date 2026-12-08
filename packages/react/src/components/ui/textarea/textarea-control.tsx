'use client'

import { dataAttr } from '#/components/shared/index.ts'

import { useTextareaContext } from './context.ts'
import type { ControlProps } from './primitives.ts'
import { Control, partAttrs } from './primitives.ts'

export interface TextareaControlProps extends ControlProps {}

/**
 * 承载边框、背景与焦点外观，并为复制、计数浮层提供定位。
 *
 * @element div
 */
export function TextareaControl(props: TextareaControlProps) {
  const { invalid, disabled, readOnly } = useTextareaContext()

  return (
    <Control
      {...partAttrs.control}
      data-invalid={dataAttr(invalid)}
      data-disabled={dataAttr(disabled)}
      data-readonly={dataAttr(readOnly)}
      {...props}
    />
  )
}

TextareaControl.displayName = 'TextareaControl'
