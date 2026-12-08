'use client'

import { dataAttr } from '#/components/shared/index.ts'

import { useInputContext } from './context.ts'
import type { TrailingProps } from './primitives.ts'
import { partAttrs, Trailing } from './primitives.ts'

export interface InputTrailingProps extends TrailingProps {}

/** @element div */
export function InputTrailing(props: InputTrailingProps) {
  const { invalid, disabled, readOnly } = useInputContext()

  return (
    <Trailing
      {...partAttrs.trailing}
      data-invalid={dataAttr(invalid)}
      data-disabled={dataAttr(disabled)}
      data-readonly={dataAttr(readOnly)}
      {...props}
    />
  )
}

InputTrailing.displayName = 'InputTrailing'
