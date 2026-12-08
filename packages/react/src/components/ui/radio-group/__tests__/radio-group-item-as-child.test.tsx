// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { RadioGroup } from '../index.ts'

describe('RadioGroup.Item 的 asChild（ItemHiddenInput 注入）', () => {
  it('宿主成为 item，隐藏输入注入到宿主内并排在 children 之后', () => {
    render(
      <RadioGroup.Root defaultValue="a">
        <RadioGroup.Item asChild value="a">
          {/* biome-ignore lint/a11y/noLabelWithoutControl: 隐藏 input 由 RadioGroup.Item 注入到该 label 内 */}
          <label data-testid="host">甲</label>
        </RadioGroup.Item>
      </RadioGroup.Root>,
    )

    const host = screen.getByTestId('host')
    expect(host.tagName).toBe('LABEL')
    // 宿主即 item：part 属性落在宿主上
    expect(host.getAttribute('data-scope')).toBe('radio-group')
    expect(host.getAttribute('data-part')).toBe('item')
    // 隐藏输入不带 data-part，按 type 取；且排在用户 children 之后
    const hidden = host.querySelector('input[type="radio"]')
    expect(hidden).not.toBeNull()
    expect(host.lastElementChild).toBe(hidden)
    expect(host.textContent).toContain('甲')
    // 宿主仍拿到 recipe 的 item 类名
    expect(host.className.length).toBeGreaterThan(0)
  })

  it('多个子节点：不渲染空白，降级并警告', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    render(
      <RadioGroup.Root defaultValue="a">
        <RadioGroup.Item asChild value="a">
          <span data-testid="a" />
          <span data-testid="b" />
        </RadioGroup.Item>
      </RadioGroup.Root>,
    )

    expect(screen.getByTestId('a')).toBeTruthy()
    expect(screen.getByTestId('b')).toBeTruthy()
    expect(String(warn.mock.calls[0]?.[0])).toContain('RadioGroupItem')
    warn.mockRestore()
  })

  it('非 asChild 形态：默认 label + 隐藏输入，children 在前', () => {
    const { container } = render(
      <RadioGroup.Root defaultValue="a">
        <RadioGroup.Item value="a">甲</RadioGroup.Item>
      </RadioGroup.Root>,
    )

    const item = container.querySelector('[data-scope="radio-group"][data-part="item"]') as HTMLElement
    expect(item.tagName).toBe('LABEL')
    expect(item.querySelector('input[type="radio"]')).not.toBeNull()
    expect(item.textContent).toBe('甲')
    expect(item.firstChild?.textContent).toBe('甲')
  })
})
