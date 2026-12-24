// @vitest-environment jsdom
import { ark } from '@ark-ui/react/factory'
import { render, screen } from '@testing-library/react'
import type { ReactNode } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { tv } from '@yaniverse/design/styling'

import { Divider } from '#/components/ui/divider/index.ts'

import { delegateAsChild, resolveAsChild, withoutAsChild } from '../as-child.ts'
import { createStyleContext } from '../create-style-context.ts'

describe('delegateAsChild（工厂专用）', () => {
  it('字符串元素：摘掉 asChild 键（值填 undefined 同样触发 React 未知属性告警）', () => {
    const props = { asChild: true, id: 'probe' }
    expect('asChild' in delegateAsChild('div', props, true)).toBe(false)
    expect('asChild' in delegateAsChild('div', props, false)).toBe(false)
    expect(delegateAsChild('div', props, true)).toEqual({ id: 'probe' })
  })

  it('复合元件：asChild 成立才回填；降级时不出现该键', () => {
    expect(delegateAsChild(ark.div, { asChild: true }, true)).toEqual({ asChild: true })
    expect('asChild' in delegateAsChild(ark.div, { asChild: true }, false)).toBe(false)
  })
})

describe('resolveAsChild（纯函数）', () => {
  it('非 asChild：原样返回，不克隆', () => {
    const child = <div className="x" />
    const resolved = resolveAsChild({ asChild: false, children: child, className: 'base', name: 'Probe' })
    expect(resolved.asChild).toBe(false)
    expect(resolved.children).toBe(child)
    expect(resolved.className).toBe('base')
  })

  it('asChild：类名 twMerge 并入子元素，自身 className 让位', () => {
    const resolved = resolveAsChild({
      asChild: true,
      children: <div className="p-4" />,
      className: 'p-2 base',
      name: 'Probe',
    })
    expect(resolved.asChild).toBe(true)
    expect(resolved.className).toBeUndefined()
    const merged = (resolved.children as { props: { className?: string } }).props.className
    expect(merged).toContain('base')
    expect(merged).toContain('p-4') // 子元素胜
    expect(merged).not.toContain('p-2') // twMerge 删掉被覆盖的默认值
  })

  it('asChild + 多元素：dev 警告并降级（内容不丢）', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const children = [<div key="a" />, <div key="b" />]
    const resolved = resolveAsChild({ asChild: true, children, className: 'base', name: 'Probe' })

    expect(resolved.asChild).toBe(false)
    expect(resolved.className).toBe('base')
    expect(resolved.children).toBe(children)
    expect(String(warn.mock.calls[0]?.[0])).toContain('[Probe]')
    expect(String(warn.mock.calls[0]?.[0])).toContain('2 个子节点')
    warn.mockRestore()
  })

  it('asChild + 纯文本：同样降级并提示', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const resolved = resolveAsChild({ asChild: true, children: '文案', className: 'base', name: 'Probe' })
    expect(resolved.asChild).toBe(false)
    expect(String(warn.mock.calls[0]?.[0])).toContain('纯文本')
    warn.mockRestore()
  })
})

const probeRecipe = tv({ slots: { root: 'root-base p-2', part: 'part-base' } })
const { withProvider, withContext } = createStyleContext(probeRecipe, { name: 'Probe' })
const ProbeRoot = withProvider(ark.div, 'root')
const ProbePart = withContext(ark.span, 'part')

describe('工厂层 asChild（经 ark factory）', () => {
  it('withProvider：宿主元素接管根节点，类名合并 + twMerge 后者胜', () => {
    render(
      <ProbeRoot asChild>
        <section className="p-4" data-testid="host" />
      </ProbeRoot>,
    )
    const host = screen.getByTestId('host')
    expect(host.tagName).toBe('SECTION')
    expect(host.className).toContain('root-base')
    expect(host.className).toContain('p-4')
    expect(host.className).not.toContain('p-2')
  })

  it('withContext：子部同样支持 asChild', () => {
    render(
      <ProbeRoot>
        <ProbePart asChild>
          <em data-testid="part" className="italic-text" />
        </ProbePart>
      </ProbeRoot>,
    )
    const part = screen.getByTestId('part')
    expect(part.tagName).toBe('EM')
    expect(part.className).toContain('part-base')
    expect(part.className).toContain('italic-text')
  })

  it('withProvider + 多子节点：不渲染空白，降级为默认元素并警告', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const children: ReactNode = [<span key="a" data-testid="a" />, <span key="b" data-testid="b" />]
    render(
      <ProbeRoot asChild data-testid="fallback">
        {children}
      </ProbeRoot>,
    )

    expect(screen.getByTestId('fallback').tagName).toBe('DIV')
    expect(screen.getByTestId('a')).toBeTruthy()
    expect(screen.getByTestId('b')).toBeTruthy()
    expect(String(warn.mock.calls[0]?.[0])).toContain('[Probe.root]')
    warn.mockRestore()
  })
})

describe('withoutAsChild（完全体收口）', () => {
  it('摘掉 asChild 键，其余 props 原样保留', () => {
    const stripped = withoutAsChild({ asChild: true, id: 'probe', visible: false })
    expect('asChild' in stripped).toBe(false)
    expect(stripped).toEqual({ id: 'probe', visible: false })
  })

  it('无 asChild 时是恒等操作', () => {
    expect(withoutAsChild({ id: 'a' })).toEqual({ id: 'a' })
    expect(withoutAsChild({})).toEqual({})
  })

  it('完全体带上 asChild 也不渲染空白（按默认元素渲染）', () => {
    // 类型层已 Omit，这里模拟 JS 调用方 / 展开转发把键带进来的情况
    const stray = { asChild: true } as unknown as { asChild?: boolean }
    render(<Divider {...stray}>新</Divider>)
    expect(screen.getByRole('separator').textContent).toBe('新')
  })
})
