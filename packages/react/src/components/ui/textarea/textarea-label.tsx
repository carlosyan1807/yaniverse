'use client'

import { dataAttr } from '#/components/shared/index.ts'

import { useTextareaContext } from './context.ts'
import type { LabelProps } from './primitives.ts'
import { Label, partAttrs } from './primitives.ts'

export interface TextareaLabelProps extends LabelProps {}

/**
 * 点击时聚焦文本域。
 *
 * @element label
 */
export function TextareaLabel({ htmlFor, ...rest }: TextareaLabelProps) {
  const { id, invalid, disabled, readOnly, required } = useTextareaContext()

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

TextareaLabel.displayName = 'TextareaLabel'
