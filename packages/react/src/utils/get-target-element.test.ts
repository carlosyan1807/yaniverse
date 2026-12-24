import { describe, expect, it } from 'vitest'

import { getTargetElement } from './get-target-element.ts'

describe('getTargetElement', () => {
  it('SSR 无 window 时返回 undefined，忽略 defaultElement 且不调用惰性目标', () => {
    let called = false
    const target = () => {
      called = true
      return null
    }

    expect(getTargetElement(target)).toBeUndefined()
    expect(getTargetElement(null, null)).toBeUndefined()
    expect(called).toBe(false)
  })
})
