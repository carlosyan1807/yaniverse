// @vitest-environment jsdom

import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { createListCollection, Select } from '../index.ts'

const collection = createListCollection({ items: [{ label: '甲', value: 'a' }] })

describe('select Root 的 asChild（HiddenSelect 注入）', () => {
  it('隐藏 <select> 注入进宿主，提交通道不丢', () => {
    render(
      <Select.Root asChild collection={collection} defaultValue={['a']}>
        <div data-testid="host">
          <Select.Trigger>
            <Select.ValueText />
          </Select.Trigger>
        </div>
      </Select.Root>,
    )

    const host = screen.getByTestId('host')
    expect(host.getAttribute('data-scope')).toBe('select')
    expect(host.getAttribute('data-part')).toBe('root')

    const hidden = host.querySelector('select')
    expect(hidden).not.toBeNull()
    // 与 checkbox 同理：内置件排在用户 children 之后
    expect(host.lastElementChild).toBe(hidden)
    expect(hidden?.getAttribute('aria-hidden')).toBe('true')
  })
})
