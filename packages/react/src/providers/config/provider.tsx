import { LocaleProvider as ArkLocaleProvider } from '@ark-ui/react/locale'
import type { PropsWithChildren } from 'react'
import { useMemo } from 'react'

import type { DeepPartial } from '@yaniverse/toolkit'
import { deepAssign } from '@yaniverse/toolkit/object'

import type { ComponentConfigContextValue } from './context.ts'
import { ConfigContext, defaultConfig } from './context.ts'

export interface ConfigProviderProps extends PropsWithChildren {
  value?: DeepPartial<ComponentConfigContextValue>
}

/**
 * 全局组件配置提供者。
 *
 * value 与 defaultConfig 深合并（deepAssign）后经 context 下发；
 * 未包裹时所有消费者回退默认配置，组件仍可正常工作。
 *
 * 各组件分节的覆盖语义见 ComponentConfigContextValue 对应字段。
 *
 * @param props - ConfigProviderProps
 * @example
 * <ConfigProvider value={{ menu: { showArrow: false } }}>...</ConfigProvider>
 * <ConfigProvider value={{ locale: 'zh-CN' }}>...</ConfigProvider>
 */
export function ConfigProvider({ children, value = {} }: ConfigProviderProps) {
  const ctxValue = useMemo<ComponentConfigContextValue>(() => deepAssign(defaultConfig, value), [value])

  return (
    <ArkLocaleProvider locale={ctxValue.locale}>
      <ConfigContext value={ctxValue}>{children}</ConfigContext>
    </ArkLocaleProvider>
  )
}
