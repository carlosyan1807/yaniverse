'use client'

import type { ActionsProps } from './primitives.ts'
import { Actions, partAttrs } from './primitives.ts'

export interface CalloutActionsProps extends ActionsProps {}

/**
 * 放置按钮等操作元素。
 *
 * @element div
 */
export function CalloutActions(props: CalloutActionsProps) {
  return <Actions {...partAttrs.actions} {...props} />
}

CalloutActions.displayName = 'CalloutActions'
