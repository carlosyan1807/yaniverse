'use client'

import { injectBuiltin } from '#/components/shared/index.ts'

import type { ControlProps } from './primitives.ts'
import { Control, HiddenInput } from './primitives.ts'

export interface RatingGroupControlProps extends ControlProps {}

/**
 * 内置隐藏输入框，随评分值参与表单提交。
 *
 * @element div
 */
export function RatingGroupControl({ asChild, children, ...rest }: RatingGroupControlProps) {
  // 隐藏输入框承载评分值与 Field 关联信息，必须与评分项同处 Control 内。
  const injected = injectBuiltin({ asChild, children, builtin: <HiddenInput />, name: 'RatingGroupControl' })

  return (
    <Control {...rest} asChild={injected.asChild}>
      {injected.children}
    </Control>
  )
}

RatingGroupControl.displayName = 'RatingGroupControl'
