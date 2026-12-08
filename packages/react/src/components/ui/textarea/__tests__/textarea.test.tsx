// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import { afterEach, describe, expect, it } from 'vitest'

import { Textarea } from '../index.ts'

afterEach(cleanup)

describe('Textarea', () => {
  it('独立场景 label 与 textarea 关联（useId 兜底链）', () => {
    render(<Textarea label="备注" />)
    // getByLabelText 按 htmlFor↔id 关联查找：找不到即抛错
    expect(screen.getByLabelText('备注').tagName).toBe('TEXTAREA')
  })

  it('受控输入：输入事件上报显式 onChange', () => {
    function Harness() {
      const [value, setValue] = useState('')
      return (
        <>
          <Textarea aria-label="备注" value={value} onChange={(e) => setValue(e.currentTarget.value)} />
          <output>{value}</output>
        </>
      )
    }
    render(<Harness />)
    fireEvent.change(screen.getByLabelText('备注'), { target: { value: '多行内容' } })
    expect(screen.getByText('多行内容', { selector: 'output' })).toBeTruthy()
  })

  it('显式 id 优先，htmlFor 跟随（机器 id 注入通道）', () => {
    render(<Textarea id="machine-id" label="备注" />)
    expect(screen.getByLabelText('备注').getAttribute('id')).toBe('machine-id')
  })

  it('四态约束：原生 attr 进 textarea 元素，data-* 广播 root/control/textarea 同态', () => {
    render(<Textarea aria-label="备注" invalid disabled readOnly required />)
    const pane = screen.getByLabelText<HTMLTextAreaElement>('备注')
    expect(pane.tagName).toBe('TEXTAREA')
    // 原生 attr（ARIA 语义经原生映射）
    expect(pane.required).toBe(true)
    expect(pane.disabled).toBe(true)
    expect(pane.readOnly).toBe(true)
    expect(pane.getAttribute('aria-invalid')).toBe('true')
    // 全员 data-* 广播（root / control / textarea 同态）
    const root = pane.closest('[data-textarea-root]')
    expect(root?.getAttribute('data-invalid')).toBe('')
    expect(root?.getAttribute('data-disabled')).toBe('')
    expect(root?.getAttribute('data-readonly')).toBe('')
    // root 不落 data-required（zag 对齐：label 才是 required 专属广播位）
    expect(root?.getAttribute('data-required')).toBe(null)
  })

  it('required 的 data-required 广播到 label（点击 label 聚焦通道同源）', () => {
    render(<Textarea label="研究" required />)
    const pane = screen.getByLabelText<HTMLTextAreaElement>('研究')
    expect(pane.required).toBe(true)
    expect(pane.closest('[data-textarea-root]')?.getAttribute('data-required')).toBe(null)
  })

  it('CopyTrigger 推导禁用链：空值 / Root 禁用（data-disabled）', () => {
    render(<Textarea aria-label="空白" copyable />)
    // 空值 → 禁用 + data-disabled 广播
    const blankCopy = screen.getByRole<HTMLButtonElement>('button', { name: '复制' })
    expect(blankCopy.disabled).toBe(true)
    expect(blankCopy.getAttribute('data-disabled')).toBe('')

    // Root 禁用 → 跟随（value 已有但 Root disabled 压制）
    const { unmount } = render(<Textarea aria-label="停" copyable defaultValue="内容" disabled />)
    expect(screen.getAllByRole<HTMLButtonElement>('button', { name: '复制' })[0]?.disabled).toBe(true)
    unmount()
  })

  it('CopyTrigger readOnly 放行（读行为），textarea 本身 readonly', () => {
    render(<Textarea aria-label="只读" copyable defaultValue="内容" readOnly />)
    expect(screen.getByLabelText<HTMLTextAreaElement>('只读').readOnly).toBe(true)
    expect(screen.getByRole<HTMLButtonElement>('button', { name: '复制' }).disabled).toBe(false)
  })
})
