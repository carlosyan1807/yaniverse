'use client'

import { dataAttr } from '#/components/shared/index.ts'

import { useInputContext } from './context.ts'
import type { LabelProps } from './primitives.ts'
import { Label, partAttrs } from './primitives.ts'

export interface InputLabelProps extends LabelProps {}

/**
 * 点击时聚焦输入框。
 *
 * @element label
 */
export function InputLabel({ htmlFor, ...rest }: InputLabelProps) {
  const { id, invalid, disabled, readOnly, required } = useInputContext()

  return (
    <Label
      {...partAttrs.label}
      data-invalid={dataAttr(invalid)}
      data-disabled={dataAttr(disabled)}
      data-readonly={dataAttr(readOnly)}
      data-required={dataAttr(required)}
      {...rest}
      htmlFor={htmlFor ?? id}
    />
  )
}

InputLabel.displayName = 'InputLabel'
