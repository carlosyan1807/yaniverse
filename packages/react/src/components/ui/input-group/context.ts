'use client'

import { createContext } from '#/utils/create-context.ts'

/** InputGroup 部件间共享的上下文值：纯场景标志（flag 非信号器——状态语义不走此通道） */
export interface InputGroupContextValue {
  /** 组场景标志：child 自知的静态环境位（如完全体 Input 在组内让出内置 label），恒真（provider 内）之外为缺省 false */
  inGroup: boolean
}

/** 组外缺省：不在组内（flag=false），Input 完全体照常自装配 */
const outsideGroup: InputGroupContextValue = { inGroup: false }

export const [InputGroupContext, useInputGroupContext] = createContext<InputGroupContextValue>({
  name: 'InputGroupContext',
  strict: false,
  defaultValue: outsideGroup,
})
