// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import { tableRecipe } from '@yaniverse/design/recipes'

import { Table } from './index.ts'

afterEach(cleanup)

describe('Table.Empty', () => {
  it('tbody 包裹 + colSpan 跨列 + 缺省文案', () => {
    const { container } = render(
      <Table.Root>
        <Table.Empty colSpan={3} />
      </Table.Root>,
    )
    const tbody = container.querySelector('tbody')
    expect(tbody).not.toBeNull()
    expect(tbody!.hasAttribute('data-table-empty')).toBe(true)
    const td = container.querySelector('td')
    expect(td!.getAttribute('colspan')).toBe('3')
    expect(screen.getByText('暂无数据')).not.toBeNull()
  })

  it('Root 级 translations 到达 Empty（RootTranslationsContext 通道）', () => {
    render(
      <Table.Root translations={{ empty: '空空如也' }}>
        <Table.Empty />
      </Table.Root>,
    )
    expect(screen.getByText('空空如也')).not.toBeNull()
  })

  it('td 挂 data-empty 豁免锚；行态底色由 cell 槽 data-[empty=true] 压透明', () => {
    const { container } = render(
      <Table.Root>
        <Table.Empty />
      </Table.Root>,
    )
    const td = container.querySelector('td')!
    expect(td.getAttribute('data-empty')).toBe('true')
    // 行态已迁 body 槽（tr 变量驱动）：空态行无 parity/detail/selected 属性，天然不染色
    expect(container.querySelector('tbody > tr')?.hasAttribute('data-parity')).toBe(false)
  })

  it('内置插画渲染（装饰件 aria-hidden，token 化着色，垂直布局）', () => {
    const { container } = render(
      <Table.Root>
        <Table.Empty />
      </Table.Root>,
    )
    const svg = container.querySelector('tbody svg')!
    expect(svg.getAttribute('aria-hidden')).toBe('true')
    expect(svg.querySelector('.fill-edge')).not.toBeNull()
    expect(svg.querySelector('.stroke-seam')).not.toBeNull()
    expect(svg.querySelector('.fill-surface')).not.toBeNull()
    // 内容容器：flex-col 垂直（插画上/文案下）
    const content = svg.parentElement!
    expect(content.hasAttribute('data-table-empty-content')).toBe(true)
    expect(content.className).toContain('flex-col')
  })

  it('decorator 覆盖插画位：传 ReactNode 替换内置插画，传 null 纯文案', () => {
    const { container } = render(
      <Table.Root>
        <Table.Empty decorator={<span data-testid="custom-decorator" />} />
      </Table.Root>,
    )
    expect(container.querySelector('[data-testid="custom-decorator"]')).not.toBeNull()
    expect(container.querySelector('tbody svg')).toBeNull()

    const { container: c2 } = render(
      <Table.Root>
        <Table.Empty decorator={null}>纯文案</Table.Empty>
      </Table.Root>,
    )
    expect(c2.querySelector('tbody svg')).toBeNull()
    expect(screen.getByText('纯文案')).not.toBeNull()
  })

  it('children 覆盖缺省文案', () => {
    render(
      <Table.Root>
        <Table.Empty>自定义空态</Table.Empty>
      </Table.Root>,
    )
    expect(screen.getByText('自定义空态')).not.toBeNull()
    expect(screen.queryByText('暂无数据')).toBeNull()
  })

  it('colSpan 缺席不落属性', () => {
    const { container } = render(
      <Table.Root>
        <Table.Empty />
      </Table.Root>,
    )
    expect(container.querySelector('td')!.hasAttribute('colspan')).toBe(false)
  })

  it('emptyCell/emptyContent 槽类由 recipe 注入，组件零直写样式类', () => {
    const { container } = render(
      <Table.Root>
        <Table.Empty />
      </Table.Root>,
    )
    const td = container.querySelector('td')!
    const cellRecipe = tableRecipe().emptyCell!()
    for (const cls of cellRecipe.split(' ')) {
      expect(td.className).toContain(cls)
    }
    const content = container.querySelector('[data-table-empty-content]')!
    const contentRecipe = tableRecipe().emptyContent!()
    for (const cls of contentRecipe.split(' ')) {
      expect(content.className).toContain(cls)
    }
  })

  it('empty tbody 保持表格布局（display 不得偏离 table-row-group，否则 colspan 失效）', () => {
    const { container } = render(
      <Table.Root>
        <Table.Empty />
      </Table.Root>,
    )
    const tbody = container.querySelector('tbody')!
    expect(tbody.className).not.toContain('flex')
    expect(tbody.className).not.toContain('items-center')
  })
})

describe('Table.Loading', () => {
  it('show 默认 true：遮罩渲染 + 缺省文案 + loading 槽类', () => {
    const { container } = render(
      <Table.Root>
        <Table.Loading />
      </Table.Root>,
    )
    const el = container.querySelector('[data-table-loading]')!
    expect(el).not.toBeNull()
    expect(el.className).toContain('absolute')
    expect(el.className).toContain('inset-0')
    expect(screen.getByText('加载中…')).not.toBeNull()
  })

  it('show=false 渲染 null', () => {
    const { container } = render(
      <Table.Root>
        <Table.Loading show={false} />
      </Table.Root>,
    )
    expect(container.querySelector('[data-table-loading]')).toBeNull()
  })

  it('children 覆盖缺省文案', () => {
    render(
      <Table.Root>
        <Table.Loading>拼命加载</Table.Loading>
      </Table.Root>,
    )
    expect(screen.getByText('拼命加载')).not.toBeNull()
    expect(screen.queryByText('加载中…')).toBeNull()
  })
})
