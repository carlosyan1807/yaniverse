// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { SegmentGroup } from '../index.ts'

const itemTexts = (container: HTMLElement) =>
  Array.from(container.querySelectorAll('[data-scope="segment-group"][data-part="item-text"]'))

describe('SegmentGroup.Item 的文本锚点', () => {
  it('纯文本 children：自动包 ItemText，可访问名取自该文本', () => {
    const { container } = render(
      <SegmentGroup.Root defaultValue="mon">
        <SegmentGroup.List>
          <SegmentGroup.Item value="mon">周一</SegmentGroup.Item>
        </SegmentGroup.List>
      </SegmentGroup.Root>,
    )

    expect(itemTexts(container)).toHaveLength(1)
    expect(screen.getByRole('radio', { name: '周一' })).toBeTruthy()
  })

  it('复杂 children 缺 ItemText：dev 警告', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    render(
      <SegmentGroup.Root defaultValue="mon">
        <SegmentGroup.List>
          <SegmentGroup.Item value="mon">
            <span>图标</span>周一
          </SegmentGroup.Item>
        </SegmentGroup.List>
      </SegmentGroup.Root>,
    )

    expect(warn).toHaveBeenCalledWith(expect.stringContaining('本项没有 <SegmentGroup.ItemText>'))
    warn.mockRestore()
  })
})
