// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { Checkbox } from '../index.ts'

const h = (container: HTMLElement, selector: string) => container.querySelector(selector) as HTMLElement | null

describe('checkbox Root 的 asChild（HiddenInput 注入）', () => {
  it('宿主成为根，HiddenInput 注入到宿主内（不丢提交值）', () => {
    const { container } = render(
      <Checkbox.Root asChild>
        {/* biome-ignore lint/a11y/noLabelWithoutControl: 隐藏 input 由 Checkbox.Root 注入到该 label 内 */}
        <label data-testid="host">甲</label>
      </Checkbox.Root>,
    )

    const host = screen.getByTestId('host')
    expect(host.tagName).toBe('LABEL')
    // 宿主即根：根 part 属性落在宿主上
    expect(host.getAttribute('data-scope')).toBe('checkbox')
    expect(host.getAttribute('data-part')).toBe('root')
    // 内置件仍在根内，且排在用户 children 之后
    // 隐藏输入不带 data-part（zag 的 getHiddenInputProps 只有 styles/type/aria），按 input 取
    const hidden = host.querySelector('input[type="checkbox"]')
    expect(hidden).not.toBeNull()
    expect(host.lastElementChild).toBe(hidden)
    expect(host.textContent).toContain('甲')
    // 宿主仍能拿到 recipe 的根类名
    expect(host.className.length).toBeGreaterThan(0)
    expect(container.querySelector('[data-scope="checkbox"][data-part="root"]')).toBe(host)
  })

  it('宿主装不下孩子（<input>）时不注入，降级为默认元素渲染并警告', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const { container } = render(
      <Checkbox.Root asChild>
        <input data-testid="host" type="checkbox" />
      </Checkbox.Root>,
    )

    // 默认元素渲染：根是 label，宿主 input 成为其子节点
    const root = h(container, '[data-scope="checkbox"][data-part="root"]')
    expect(root?.tagName).toBe('LABEL')
    expect(screen.getByTestId('host').parentElement).toBe(root)
    // 没有把 input 塞进 input
    expect(screen.getByTestId('host').querySelector('input')).toBeNull()
    expect(String(warn.mock.calls[0]?.[0])).toContain('CheckboxRoot')
    expect(String(warn.mock.calls[0]?.[0])).toContain('<input>')
    warn.mockRestore()
  })

  it('多个子节点：不渲染空白，降级并警告', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    render(
      <Checkbox.Root asChild>
        <span data-testid="a" />
        <span data-testid="b" />
      </Checkbox.Root>,
    )

    expect(screen.getByTestId('a')).toBeTruthy()
    expect(screen.getByTestId('b')).toBeTruthy()
    expect(String(warn.mock.calls[0]?.[0])).toContain('2 个子节点')
    warn.mockRestore()
  })

  it('非 asChild 形态不变：defaultRoot 仍是 label，HiddenInput 在其内', () => {
    const { container } = render(<Checkbox.Root>甲</Checkbox.Root>)
    const root = h(container, '[data-scope="checkbox"][data-part="root"]')

    expect(root?.tagName).toBe('LABEL')
    expect(root?.querySelector('input[type="checkbox"]')).not.toBeNull()
  })
})
