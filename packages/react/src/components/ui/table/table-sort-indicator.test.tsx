// @vitest-environment jsdom
import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import { tableRecipe } from '@yaniverse/design/recipes'

import { Table } from './index.ts'

afterEach(cleanup)

/**
 * 槽件依赖 StyleContext，宿主 = Table.Root（与 Resizer 挂 ColumnHeader 同一契约：
 * withContext 子槽件须在 withProvider 根子树内使用）。
 */
function renderIndicator(ui: React.ReactElement) {
  return render(<Table.Root>{ui}</Table.Root>)
}

describe('Table.SortIndicator', () => {
  it('容器挂 sortIndicator 槽类与 data-sorted', () => {
    const { container } = renderIndicator(<Table.SortIndicator sorted="asc" />)
    const el = container.querySelector('[data-table-sort-indicator]')!
    const recipeClass = tableRecipe().sortIndicator!()
    expect(el.className).toContain('flex')
    for (const cls of recipeClass.split(' ')) {
      expect(el.className).toContain(cls)
    }
    expect(el.getAttribute('data-sorted')).toBe('asc')
    expect(el.getAttribute('aria-hidden')).toBe('true')
  })

  it('asc：up 槽落 data-current（presence），down 槽不落', () => {
    const { container } = renderIndicator(<Table.SortIndicator sorted="asc" />)
    const [up, down] = container.querySelectorAll('[data-table-sort-indicator] > span')
    expect(up!.getAttribute('data-current')).toBe('')
    expect(down!.hasAttribute('data-current')).toBe(false)
  })

  it('desc 镜像：down 槽落 data-current，up 槽不落', () => {
    const { container } = renderIndicator(<Table.SortIndicator sorted="desc" />)
    const [up, down] = container.querySelectorAll('[data-table-sort-indicator] > span')
    expect(up!.hasAttribute('data-current')).toBe(false)
    expect(down!.getAttribute('data-current')).toBe('')
  })

  it('未排序：双槽均不落 data-current，data-sorted 不落属性', () => {
    const { container } = renderIndicator(<Table.SortIndicator sorted={false} />)
    const el = container.querySelector('[data-table-sort-indicator]')!
    const [up, down] = container.querySelectorAll('[data-table-sort-indicator] > span')
    expect(up!.hasAttribute('data-current')).toBe(false)
    expect(down!.hasAttribute('data-current')).toBe(false)
    expect(el.hasAttribute('data-sorted')).toBe(false)
  })

  it('着色归 recipe 子槽（data-current 驱动），槽类由 withContext 注入', () => {
    const { container } = renderIndicator(<Table.SortIndicator sorted="desc" />)
    const [up, down] = container.querySelectorAll('[data-table-sort-indicator] > span')
    const ascClass = tableRecipe().sortIndicatorAsc!()
    const descClass = tableRecipe().sortIndicatorDesc!()
    expect(ascClass).toContain('-mb-1')
    expect(descClass).toContain('-mt-1')
    for (const cls of ['text-edge', 'data-current:text-ink-dim']) {
      expect(ascClass).toContain(cls)
      expect(descClass).toContain(cls)
    }
    for (const cls of ascClass.split(' ')) {
      expect(up!.className).toContain(cls)
    }
    for (const cls of descClass.split(' ')) {
      expect(down!.className).toContain(cls)
    }
  })

  it('函数 children：拿到 sorted 自行分支，默认双箭头不再渲染', () => {
    const { container } = renderIndicator(
      <Table.SortIndicator sorted="desc">{(sorted) => <span data-testid="branch">{sorted}</span>}</Table.SortIndicator>,
    )
    expect(container.querySelector('[data-testid="branch"]')!.textContent).toBe('desc')
    // 只剩函数返回的那一个子节点
    expect(container.querySelector('[data-table-sort-indicator] > span')!.getAttribute('data-testid')).toBe('branch')
  })

  it('子件拼装：Asc/Desc 各按 sorted 自算点亮（presence 档）', () => {
    const { container } = renderIndicator(
      <Table.SortIndicator sorted="asc">
        {(sorted) => (
          <>
            <Table.SortIndicatorAsc sorted={sorted} data-testid="asc" />
            <Table.SortIndicatorDesc sorted={sorted} data-testid="desc" />
          </>
        )}
      </Table.SortIndicator>,
    )
    expect(container.querySelector('[data-testid="asc"]')!.getAttribute('data-current')).toBe('')
    expect(container.querySelector('[data-testid="desc"]')!.hasAttribute('data-current')).toBe(false)
  })

  it('子件独立使用：不传 sorted 时双槽均不点亮', () => {
    const { container } = renderIndicator(
      <>
        <Table.SortIndicatorAsc data-testid="asc" />
        <Table.SortIndicatorDesc data-testid="desc" />
      </>,
    )
    expect(container.querySelector('[data-testid="asc"]')!.hasAttribute('data-current')).toBe(false)
    expect(container.querySelector('[data-testid="desc"]')!.hasAttribute('data-current')).toBe(false)
  })

  it('className 落在容器上', () => {
    const { container } = renderIndicator(<Table.SortIndicator sorted={false} className="ml-2" />)
    expect(container.querySelector('[data-table-sort-indicator]')!.className).toContain('ml-2')
  })

  it('内置 chevron 为 em 化尺寸（size-[1em]）', () => {
    const { container } = renderIndicator(<Table.SortIndicator sorted="asc" />)
    const svgs = container.querySelectorAll('svg')
    expect(svgs).toHaveLength(2)
    expect(svgs[0]!.getAttribute('class')).toContain('size-[1em]')
  })

  it('icons 覆盖：覆盖件渲染于对应槽位，缺席槽回退内置 chevron', () => {
    const { container } = renderIndicator(
      <Table.SortIndicator
        sorted="asc"
        icons={{
          asc: <svg data-testid="custom-up" />,
        }}
      />,
    )
    const [up, down] = container.querySelectorAll('[data-table-sort-indicator] > span')
    expect(container.querySelector('[data-testid="custom-up"]')).not.toBeNull()
    // 缺席的 down 槽仍是内置 chevron（Icon 渲染 svg 且 em 化）
    expect(down!.querySelector('svg')!.getAttribute('class')).toContain('size-[1em]')
    // data-current 着色机制不受覆盖影响
    expect(up!.getAttribute('data-current')).toBe('')
    expect(down!.hasAttribute('data-current')).toBe(false)
  })
})
