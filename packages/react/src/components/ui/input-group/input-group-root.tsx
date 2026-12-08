'use client'

import { InputGroupContext } from './context.ts'
import type { RootProps } from './primitives.ts'
import { partAttrs, Root } from './primitives.ts'

export interface InputGroupRootProps extends RootProps {}

/**
 * 负责统一外框与状态反馈；组内输入控件不再自绘外框。
 *
 * @element div
 */
export function InputGroupRoot(props: InputGroupRootProps) {
  // 广播组内语境：完全体 Input 等在组内静默让出内置 label。
  return (
    <InputGroupContext value={{ inGroup: true }}>
      <Root {...partAttrs.root} {...props} />
    </InputGroupContext>
  )
}

InputGroupRoot.displayName = 'InputGroupRoot'
