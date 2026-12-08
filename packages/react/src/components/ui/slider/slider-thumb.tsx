'use client'

import { injectBuiltin } from '#/components/shared/index.ts'

import type { ThumbProps } from './primitives.ts'
import { HiddenInput, Thumb } from './primitives.ts'

export interface SliderThumbProps extends ThumbProps {}

/**
 * 自动内置隐藏输入框，随滑块值参与表单提交。
 *
 * @element div
 */
export function SliderThumb({ asChild, children, ...rest }: SliderThumbProps) {
  // 隐藏输入框承载滑块值；多值滑块每个 Thumb 各输出一个。
  const injected = injectBuiltin({ asChild, children, builtin: <HiddenInput />, name: 'SliderThumb' })

  return (
    <Thumb {...rest} asChild={injected.asChild}>
      {injected.children}
    </Thumb>
  )
}

SliderThumb.displayName = 'SliderThumb'
