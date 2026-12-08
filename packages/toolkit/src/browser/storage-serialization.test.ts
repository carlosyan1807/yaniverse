import { describe, expect, it } from 'vitest'

import { deserializeStorageValue, STORAGE_DESERIALIZE_INTENTS, serializeStorageValue } from './storage-serialization.ts'

describe('storage serialization', () => {
  it('serialize / deserialize 往返', () => {
    const raw = serializeStorageValue({ a: 1, b: 'x' })
    expect(deserializeStorageValue(raw, null)).toEqual({
      value: { a: 1, b: 'x' },
      intent: STORAGE_DESERIALIZE_INTENTS.Ok,
    })
  })

  it('missing：无 key 返回 fallback', () => {
    expect(deserializeStorageValue(null, { fallback: true })).toEqual({
      value: { fallback: true },
      intent: STORAGE_DESERIALIZE_INTENTS.Missing,
    })
  })

  it('removed：JSON null 视为显式删除', () => {
    expect(deserializeStorageValue('null', { fallback: true })).toEqual({
      value: { fallback: true },
      intent: STORAGE_DESERIALIZE_INTENTS.Removed,
    })
  })

  it('corrupt：解析失败返回 fallback', () => {
    expect(deserializeStorageValue('{broken', { fallback: true })).toEqual({
      value: { fallback: true },
      intent: STORAGE_DESERIALIZE_INTENTS.Corrupt,
    })
  })
})
