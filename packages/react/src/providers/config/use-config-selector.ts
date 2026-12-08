import type { ComponentConfigContextValue } from './context.ts'
import { useConfig } from './context.ts'

export function useConfigSelector<T>(selector: (config: ComponentConfigContextValue) => T): T {
  const config = useConfig()

  return selector(config)
}
