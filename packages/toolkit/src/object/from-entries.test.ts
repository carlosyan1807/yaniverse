import { describe, expect, expectTypeOf, it } from 'vitest'

import { entries } from './entries.ts'
import { fromEntries } from './from-entries.ts'

describe('fromEntries - 运行时与原生一致', () => {
  it('返回与 Object.fromEntries 相同的对象', () => {
    const pairs: Array<readonly ['a' | 'b', number | string]> = [
      ['a', 1],
      ['b', 'x'],
    ]
    expect(fromEntries(pairs)).toEqual(Object.fromEntries(pairs))
  })

  it('空数组返回空对象', () => {
    expect(fromEntries([])).toEqual({})
  })
})

describe('fromEntries - 类型精确化', () => {
  it('键取并集、值取并集（逐键精确由调用方映射类型承接）', () => {
    const pairs: Array<readonly ['a' | 'b', number | string]> = [
      ['a', 1],
      ['b', 'x'],
    ]
    expectTypeOf(fromEntries(pairs)).toEqualTypeOf<Record<'a' | 'b', number | string>>()
  })

  it('与 entries 往返不丢键（立项理由）', () => {
    const obj = { a: 1, b: 'x' }
    const roundTripped = fromEntries(entries(obj))
    expectTypeOf(roundTripped).toEqualTypeOf<Record<'a' | 'b', number | string>>()
    expect(roundTripped).toEqual(obj)
  })
})
