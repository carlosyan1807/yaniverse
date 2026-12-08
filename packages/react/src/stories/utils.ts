import { isPlainObject } from '@yaniverse/toolkit'

export function getKeys<T extends Record<string, unknown>>(recipe: T) {
  if (!isPlainObject(recipe)) return []

  return Object.keys(recipe) as (keyof T)[]
}
