// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { Button, IconButton } from '../index.ts'

describe('Button asChild', () => {
  it('宿主即按钮：保留宿主属性，不再产出 <button>', () => {
    render(
      <Button asChild intent="primary">
        <a href="/fallback">回退</a>
      </Button>,
    )
    const link = screen.getByRole('link', { name: '回退' })
    expect(link.tagName).toBe('A')
    expect(link.getAttribute('href')).toBe('/fallback')
    // 配方类落到宿主上（不在外层多套一层）
    expect(link.className.length).toBeGreaterThan(0)
    expect(screen.queryByRole('button')).toBeNull()
    // asChild 是库内部开关，不该漏到 DOM
    expect(link.hasAttribute('asChild')).toBe(false)
  })

  it('asChild = 宿主整件替换：leading / trailing 不渲染并告警', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    render(
      <Button asChild leading={<i data-testid="start" />} trailing={<i data-testid="end" />}>
        <a href="/x">保存</a>
      </Button>,
    )
    const link = screen.getByRole('link', { name: '保存' })
    expect(link.textContent).toBe('保存')
    expect(screen.queryByTestId('start')).toBeNull()
    expect(screen.queryByTestId('end')).toBeNull()
    expect(warn).toHaveBeenCalled()
    warn.mockRestore()
  })

  it('宿主非单元素时降级为默认元素并告警，内容不丢', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    render(
      <Button asChild>
        <a href="/a">一</a>
        <a href="/b">二</a>
      </Button>,
    )
    expect(screen.getByRole('button').tagName).toBe('BUTTON')
    expect(screen.getAllByRole('link')).toHaveLength(2)
    expect(warn).toHaveBeenCalled()
    warn.mockRestore()
  })
})

describe('IconButton asChild', () => {
  it('宿主即按钮：aria-label 与图标一并落到宿主', () => {
    render(
      <IconButton asChild aria-label="设置">
        <a href="/settings">
          <svg data-testid="icon" />
        </a>
      </IconButton>,
    )
    const link = screen.getByRole('link', { name: '设置' })
    expect(link.tagName).toBe('A')
    expect(screen.getByTestId('icon')).toBeTruthy()
    expect(screen.queryByRole('button')).toBeNull()
  })
})
