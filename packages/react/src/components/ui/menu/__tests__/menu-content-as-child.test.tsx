// @vitest-environment jsdom

import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { Menu } from '../index.ts'

const arrowSel = '[data-scope="menu"][data-part="arrow"]'

describe('Menu.Content 的 asChild 与箭头', () => {
  it('非 asChild 时内置箭头随 showArrow 渲染', () => {
    render(
      <Menu>
        <Menu.Trigger>打开</Menu.Trigger>
        <Menu.Content showArrow>
          <Menu.Item value="a">甲</Menu.Item>
        </Menu.Content>
      </Menu>,
    )
    fireEvent.click(screen.getByText('打开'))
    expect(document.querySelector(arrowSel)).not.toBeNull()
  })

  it('asChild 时不内置箭头，应用层可自拼', () => {
    render(
      <Menu>
        <Menu.Trigger>打开</Menu.Trigger>
        <Menu.Content asChild>
          <div data-testid="host">
            <Menu.Item value="a">甲</Menu.Item>
            <Menu.Arrow>
              <Menu.ArrowTip />
            </Menu.Arrow>
          </div>
        </Menu.Content>
      </Menu>,
    )
    fireEvent.click(screen.getByText('打开'))
    // 宿主即内容层：自拼的箭头落在用户 div 里
    const host = screen.getByTestId('host')
    expect(host.querySelector(arrowSel)).not.toBeNull()
  })

  it('asChild 且显式 showArrow 时给出 dev 警告', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    render(
      <Menu>
        <Menu.Trigger>打开</Menu.Trigger>
        <Menu.Content asChild showArrow>
          <div>
            <Menu.Item value="a">甲</Menu.Item>
          </div>
        </Menu.Content>
      </Menu>,
    )
    fireEvent.click(screen.getByText('打开'))
    expect(warn.mock.calls.some(([msg]) => String(msg).includes('asChild 下不内置箭头'))).toBe(true)
    warn.mockRestore()
  })
})
