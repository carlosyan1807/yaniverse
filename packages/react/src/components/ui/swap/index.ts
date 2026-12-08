import { Indicator, Root, RootProvider } from './primitives.ts'

export {
  type UseSwapContext,
  type UseSwapProps,
  type UseSwapReturn,
  useSwap,
  useSwapContext,
} from './primitives.ts'

export const Swap = Object.assign(
  Root,
  {
    Root,
    RootProvider,
    Indicator,
  },
  { displayName: 'Swap' },
)

export {
  Indicator as SwapIndicator,
  type IndicatorProps as SwapIndicatorProps,
  Root as SwapRoot,
  type RootProps as SwapRootProps,
  type RootProps as SwapProps,
  RootProvider as SwapRootProvider,
  type RootProviderProps as SwapRootProviderProps,
} from './primitives.ts'
