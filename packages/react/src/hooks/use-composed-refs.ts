import { useCallback } from 'react'

import type { PossibleRef } from '../utils/compose-refs.ts'
import { composeRefs } from '../utils/compose-refs.ts'

export function useComposedRefs<T>(...refs: PossibleRef<T>[]) {
  // biome-ignore lint/correctness/useExhaustiveDependencies: refs 是 rest 参数，你分析错了伙计
  return useCallback(composeRefs(...refs), refs)
}
