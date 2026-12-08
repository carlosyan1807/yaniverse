import { useEffect } from 'react'

import { useLatest } from './use-latest.ts'

export function useUnmount(fn: VoidFunction) {
  const fnRef = useLatest(fn)

  useEffect(
    () => () => {
      fnRef.current?.()
    },
    [],
  )
}
