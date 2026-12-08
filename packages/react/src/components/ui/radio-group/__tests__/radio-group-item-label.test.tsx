// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { RadioGroup } from '../index.ts'

const itemTexts = (container: HTMLElement) =>
  Array.from(container.querySelectorAll('[data-scope="radio-group"][data-part="item-text"]'))

describe('RadioGroup.Item 的文本锚点', () => {
  it('纯文本 children：自动包 ItemText，可访问名取自该文本', () => {
    const { container } = render(
      <RadioGroup.Root defaultValue="mon">
        <RadioGroup.Item value="mon">周一</RadioGroup.Item>
        <RadioGroup.Item value="tue">周二</RadioGroup.Item>
      </RadioGroup.Root>,
    )

    expect(screen.getByRole('radio', { name: '周一' })).toBeTruthy()
    expect(itemTexts(container)).toHaveLength(2)
    // 隐藏输入的 aria-labelledby 指向自动包出的 span
    const hidden = container.querySelector('input[type="radio"]')
    const labelledBy = hidden?.getAttribute('aria-labelledby')
    expect(labelledBy).toBeTruthy()
    expect(container.querySelector(`[id="${labelledBy}"]`)?.textContent).toBe('周一')
  })

  it('显式 ItemText：不重复渲染，锚点仍唯一', () => {
    const { container } = render(
      <RadioGroup.Root defaultValue="mon">
        <RadioGroup.Item value="mon">
          <RadioGroup.ItemText>周一</RadioGroup.ItemText>
        </RadioGroup.Item>
      </RadioGroup.Root>,
    )

    expect(itemTexts(container)).toHaveLength(1)
    expect(screen.getByRole('radio', { name: '周一' })).toBeTruthy()
  })

  it('深层包装的 ItemText：能识别，不误报', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const { container } = render(
      <RadioGroup.Root defaultValue="mon">
        <RadioGroup.Item value="mon">
          <span>
            <em>
              <RadioGroup.ItemText>周一</RadioGroup.ItemText>
            </em>
          </span>
        </RadioGroup.Item>
      </RadioGroup.Root>,
    )

    expect(itemTexts(container)).toHaveLength(1)
    expect(warn).not.toHaveBeenCalled()
    warn.mockRestore()
  })

  it('复杂 children 缺 ItemText：dev 警告，且可访问名回退到整行文本', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    render(
      <RadioGroup.Root defaultValue="mon">
        <RadioGroup.Item value="mon">
          <RadioGroup.ItemControl />
          周一
        </RadioGroup.Item>
      </RadioGroup.Root>,
    )

    expect(warn).toHaveBeenCalledWith(expect.stringContaining('本项没有 <RadioGroup.ItemText>'))
    expect(screen.getByRole('radio', { name: /周一/ })).toBeTruthy()
    warn.mockRestore()
  })

  it('多个 ItemText：dev 警告重复 id', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    render(
      <RadioGroup.Root defaultValue="mon">
        <RadioGroup.Item value="mon">
          <RadioGroup.ItemText>周一</RadioGroup.ItemText>
          <RadioGroup.ItemText>周一</RadioGroup.ItemText>
        </RadioGroup.Item>
      </RadioGroup.Root>,
    )

    expect(warn).toHaveBeenCalledWith(expect.stringContaining('抢同一个 id'))
    warn.mockRestore()
  })
})
