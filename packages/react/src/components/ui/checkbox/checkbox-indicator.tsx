'use client'

import type { ReactNode } from 'react'

import { IconCheck, IconMinus } from '#/components/icons/index.ts'

import type { IndicatorProps } from './primitives.ts'
import { Indicator, useCheckboxContext } from './primitives.ts'

export interface CheckboxIndicatorProps extends Omit<IndicatorProps, 'indeterminate' | 'children'> {
  /** 选中态的标记内容（缺省对勾；可以是任意节点，不限图标） */
  checkedMark?: ReactNode
  /** 半选态的标记内容（缺省减号；同上） */
  indeterminateMark?: ReactNode
}

/** @element div */
export function CheckboxIndicator({ checkedMark, indeterminateMark, ...rest }: CheckboxIndicatorProps) {
  const ctx = useCheckboxContext()

  return (
    <Indicator {...rest} indeterminate={ctx.indeterminate}>
      {ctx.indeterminate ? (indeterminateMark ?? <IconMinus />) : (checkedMark ?? <IconCheck />)}
    </Indicator>
  )
}

CheckboxIndicator.displayName = 'CheckboxIndicator'
