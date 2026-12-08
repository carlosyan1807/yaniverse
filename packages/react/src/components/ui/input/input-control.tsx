'use client'

import { dataAttr } from '#/components/shared/index.ts'

import { useInputContext } from './context.ts'
import type { ControlProps } from './primitives.ts'
import { Control, partAttrs } from './primitives.ts'

export interface InputControlProps extends ControlProps {}

/**
 * 承载边框、背景与焦点外观，并水平排列前后缀和输入元素。
 *
 * @element div
 */
export function InputControl(props: InputControlProps) {
  const { invalid, disabled, readOnly } = useInputContext()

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

InputControl.displayName = 'InputControl'
