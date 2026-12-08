import { describe, expect, it } from 'vitest'

import { entries } from './entries.ts'
import { keys } from './keys.ts'
import { mapKeys } from './map-keys.ts'
import { mapValues } from './map-values.ts'
import { values } from './values.ts'

describe('mapValues', () => {
  it('变换每个值', () => {
    expect(mapValues({ a: 1, b: 2 }, (v) => v * 10)).toEqual({ a: 10, b: 20 })
  })
})

describe('mapKeys', () => {
  it('变换每个键', () => {
    expect(mapKeys({ a: 1, b: 2 }, (k) => k.toUpperCase())).toEqual({ A: 1, B: 2 })
  })
})

describe('keys/values/entries', () => {
  it('keys 返回 keyof 类型', () => {
    const obj = { a: 1, b: 2 }
    const ks = keys(obj)
    expect(ks).toEqual(['a', 'b'])
  })

  it('values 返回值数组', () => {
    expect(values({ a: 1, b: 2 })).toEqual([1, 2])
  })

  it('entries 返回键值对', () => {
    expect(entries({ a: 1, b: 2 })).toEqual([
      ['a', 1],
      ['b', 2],
    ])
  })
})
