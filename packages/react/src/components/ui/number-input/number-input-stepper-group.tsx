'use client'

import type { ReactNode } from 'react'

import type { StepperGroupProps } from './primitives.ts'
import { partAttrs, StepperGroup } from './primitives.ts'

export interface NumberInputStepperGroupProps extends StepperGroupProps {
  /** 步进键（上/下触发器，纵叠排列；移动端前后缀分支另案） */
  children?: ReactNode | undefined
}

/**
 * 纵向排列增加与减少触发器。
 *
 * @element div
 */
export function NumberInputStepperGroup(props: NumberInputStepperGroupProps) {
  return <StepperGroup {...partAttrs.stepperGroup} {...props} />
}

NumberInputStepperGroup.displayName = 'NumberInputStepperGroup'
