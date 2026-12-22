import { useCallback, useSyncExternalStore } from 'react'

type StoryDockValues = Record<string, unknown>

let values: StoryDockValues = {}
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function getSnapshot() {
  return values
}

function setDockValue(key: string, value: unknown) {
  values = { ...values, [key]: value }
  for (const listener of listeners) listener()
}

export function useStoryDockValue<T>(key: string, initial: T) {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
  const value = (key in snapshot ? snapshot[key] : initial) as T

  const setValue = useCallback((next: T) => setDockValue(key, next), [key])

  return [value, setValue] as const
}
