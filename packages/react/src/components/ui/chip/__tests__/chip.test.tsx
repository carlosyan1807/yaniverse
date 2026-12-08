// @vitest-environment jsdom
// translations 三级通道契约：provider 分节 > 组件缺省，显式 prop > provider，原生 aria-label 最高优先
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import { ConfigProvider } from '#/providers/config/index.ts'

import { Chip } from '../index.ts'

afterEach(cleanup)

describe('chip translations 三级通道', () => {
  it('provider 分节覆盖内建缺省', () => {
    render(
      <ConfigProvider value={{ chip: { translations: { closeTrigger: '删除标签' } } }}>
        <Chip>
          <Chip.CloseTrigger />
        </Chip>
      </ConfigProvider>,
    )
    expect(screen.getByRole('button').getAttribute('aria-label')).toBe('删除标签')
  })

  it('显式 prop 覆盖 provider', () => {
    render(
      <ConfigProvider value={{ chip: { translations: { closeTrigger: '删除标签' } } }}>
        <Chip translations={{ closeTrigger: '移除' }}>
          <Chip.CloseTrigger />
        </Chip>
      </ConfigProvider>,
    )
    expect(screen.getByRole('button').getAttribute('aria-label')).toBe('移除')
  })

  it('原生 aria-label 最高优先', () => {
    render(
      <Chip translations={{ closeTrigger: '移除' }}>
        <Chip.CloseTrigger aria-label="自定义" />
      </Chip>,
    )
    expect(screen.getByRole('button').getAttribute('aria-label')).toBe('自定义')
  })

  it('translations 不落到 DOM（HOC 挂薄根，不挂 recipe 的 DOM 绑定）', () => {
    const { container } = render(<Chip translations={{ closeTrigger: '移除' }}>标签</Chip>)

    expect(container.firstElementChild?.hasAttribute('translations')).toBe(false)
  })
})
