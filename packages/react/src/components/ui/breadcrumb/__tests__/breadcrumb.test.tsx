// @vitest-environment jsdom
// Root 级 translations 经 RootTranslationsContext 下发：Root 自身与子件读同一份合并结果
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import { ConfigProvider } from '#/providers/config/index.ts'

import { Breadcrumb } from '../index.ts'

afterEach(cleanup)

describe('breadcrumb translations 通道', () => {
  it('Root 显式 prop 同时到达 Root（rootLabel）与 Ellipsis（ellipsisLabel）', () => {
    const { container } = render(
      <Breadcrumb.Root translations={{ rootLabel: '路径', ellipsisLabel: '更多' }}>
        <Breadcrumb.List>
          <Breadcrumb.Item>
            <Breadcrumb.Ellipsis />
          </Breadcrumb.Item>
        </Breadcrumb.List>
      </Breadcrumb.Root>,
    )
    expect(container.querySelector('nav')?.getAttribute('aria-label')).toBe('路径')
    expect(screen.getByRole('button').getAttribute('aria-label')).toBe('更多')
  })

  it('provider 分节作为 Root 缺省层', () => {
    const { container } = render(
      <ConfigProvider value={{ breadcrumb: { translations: { rootLabel: '面包屑' } } }}>
        <Breadcrumb.Root>
          <Breadcrumb.List>
            <Breadcrumb.Item>
              <Breadcrumb.Ellipsis />
            </Breadcrumb.Item>
          </Breadcrumb.List>
        </Breadcrumb.Root>
      </ConfigProvider>,
    )
    expect(container.querySelector('nav')?.getAttribute('aria-label')).toBe('面包屑')
  })

  it('translations 不落到 DOM', () => {
    const { container } = render(
      <Breadcrumb.Root translations={{ rootLabel: '路径' }}>
        <Breadcrumb.List>
          <Breadcrumb.Item>首页</Breadcrumb.Item>
        </Breadcrumb.List>
      </Breadcrumb.Root>,
    )
    expect(container.querySelector('[translations]')).toBeNull()
  })
})
