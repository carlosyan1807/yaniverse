'use client'

import { withoutAsChild } from '#/components/shared/index.ts'

import type { CheckboxIndicatorProps } from './checkbox-indicator.tsx'
import { CheckboxIndicator } from './checkbox-indicator.tsx'
import type { CheckboxRootProps } from './checkbox-root.tsx'
import { CheckboxRoot } from './checkbox-root.tsx'
import { Control, Label } from './primitives.ts'

export interface CheckboxProps
  extends Omit<CheckboxRootProps, 'asChild'>,
    Pick<CheckboxIndicatorProps, 'checkedMark' | 'indeterminateMark'> {}

/**
 * 组合控件、标签与隐藏输入，支持受控与非受控状态。
 *
 * @element label
 */
export function Checkbox(props: CheckboxProps) {
  const { children, checkedMark, indeterminateMark, ...rest } = withoutAsChild(props)
  return (
    <CheckboxRoot {...rest}>
      <Control>
        <CheckboxIndicator checkedMark={checkedMark} indeterminateMark={indeterminateMark} />
      </Control>
      {children && <Label>{children}</Label>}
    </CheckboxRoot>
  )
}

Checkbox.displayName = 'Checkbox'
