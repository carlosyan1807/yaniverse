// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { SegmentGroup } from '../index.ts'

const Item = SegmentGroup.Item

describe('SegmentGroup.Item 的 asChild（ItemHiddenInput 注入）', () => {
  it('宿主成为 item，隐藏输入注入到宿主内并排在 children 之后', () => {
    render(
      <SegmentGroup defaultValue="a">
        <SegmentGroup.List>
          <Item asChild value="a">
            {/* biome-ignore lint/a11y/noLabelWithoutControl: 隐藏 input 由 SegmentGroup.Item 注入到该 label 内 */}
            <label data-testid="host">甲</label>
          </Item>
        </SegmentGroup.List>
      </SegmentGroup>,
    )

    const host = screen.getByTestId('host')
    expect(host.tagName).toBe('LABEL')
    expect(host.getAttribute('data-scope')).toBe('segment-group')
    expect(host.getAttribute('data-part')).toBe('item')
    const hidden = host.querySelector('input[type="radio"]')
    expect(hidden).not.toBeNull()
    expect(host.lastElementChild).toBe(hidden)
    expect(host.textContent).toContain('甲')
  })

  it('多个子节点：不渲染空白，降级并警告', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    render(
      <SegmentGroup defaultValue="a">
        <SegmentGroup.List>
          <Item asChild value="a">
            <span data-testid="a" />
            <span data-testid="b" />
          </Item>
        </SegmentGroup.List>
      </SegmentGroup>,
    )

    expect(screen.getByTestId('a')).toBeTruthy()
    expect(screen.getByTestId('b')).toBeTruthy()
    expect(String(warn.mock.calls[0]?.[0])).toContain('SegmentGroupItem')
    warn.mockRestore()
  })

  it('非 asChild 形态：默认 label + 隐藏输入，children 在前', () => {
    const { container } = render(
      <SegmentGroup defaultValue="a">
        <SegmentGroup.List>
          <Item value="a">甲</Item>
        </SegmentGroup.List>
      </SegmentGroup>,
    )

    const item = container.querySelector('[data-scope="segment-group"][data-part="item"]') as HTMLElement
    expect(item.tagName).toBe('LABEL')
    expect(item.querySelector('input[type="radio"]')).not.toBeNull()
    expect(item.firstChild?.textContent).toBe('甲')
  })
})
