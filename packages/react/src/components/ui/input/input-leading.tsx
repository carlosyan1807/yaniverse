'use client'

import { dataAttr } from '#/components/shared/index.ts'

import { useInputContext } from './context.ts'
import type { LeadingProps } from './primitives.ts'
import { Leading, partAttrs } from './primitives.ts'

export interface InputLeadingProps extends LeadingProps {}

/** @element div */
export function InputLeading(props: InputLeadingProps) {
  const { invalid, disabled, readOnly } = useInputContext()

  return (
    <Leading
      {...partAttrs.leading}
      data-invalid={dataAttr(invalid)}
      data-disabled={dataAttr(disabled)}
      data-readonly={dataAttr(readOnly)}
      {...props}
    />
  )
}

InputLeading.displayName = 'InputLeading'
