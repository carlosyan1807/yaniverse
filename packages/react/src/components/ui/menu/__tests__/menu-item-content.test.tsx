// @vitest-environment jsdom

import { fireEvent, render, screen } from '@testing-library/react'
import type { ReactNode } from 'react'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index.ts'

function renderMenu(children: ReactNode) {
  return render(
    <Menu>
      <Menu.Trigger>打开</Menu.Trigger>
      <Menu.Content>{children}</Menu.Content>
    </Menu>,
  )
}

describe('MenuItem 内容装配回归', () => {
  it('children 进 Title 槽', () => {
    renderMenu(<Menu.Item value="copy">复制</Menu.Item>)
    fireEvent.click(screen.getByText('打开'))
    expect(screen.getByText('复制').closest('[data-item-content-title]')).not.toBeNull()
  })

  it('DOM title 透传（行宿主 tooltip 通道）', () => {
    renderMenu(
      <Menu.Item value="copy" title="悬停提示">
        复制
      </Menu.Item>,
    )
    fireEvent.click(screen.getByText('打开'))
    expect(screen.getByText('复制').closest('[data-part="item"]')?.getAttribute('title')).toBe('悬停提示')
  })

  it('asChild 跳布局直出 children', () => {
    renderMenu(
      <Menu.Item value="copy" asChild>
        <span data-testid="custom">自理</span>
      </Menu.Item>,
    )
    fireEvent.click(screen.getByText('打开'))
    expect(screen.getByTestId('custom')).not.toBeNull()
  })
})
