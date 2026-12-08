// @vitest-environment jsdom

import { cleanup, render } from '@testing-library/react'
import { createRef } from 'react'
import { afterEach, describe, expect, it } from 'vitest'

import type { TableRevealVisibility } from './context.ts'
import { Table } from './index.ts'
import { TableCell } from './table-cell.tsx'
import type { TableSortDirection } from './table-sort-indicator.tsx'

function TableHeaderProbe({
  withReveal = false,
  tabIndex,
  tableVisibility,
  columnVisibility,
  revealVisibility,
  revealDataVisibility,
  headerRef,
  sorted,
  filtered,
  highlight,
}: {
  withReveal?: boolean
  tabIndex?: number
  tableVisibility?: TableRevealVisibility
  columnVisibility?: TableRevealVisibility
  revealVisibility?: TableRevealVisibility
  revealDataVisibility?: string
  headerRef?: React.Ref<HTMLTableCellElement>
  sorted?: TableSortDirection
  filtered?: boolean
  highlight?: boolean
}) {
  return (
    <Table.Root>
      <Table.Content revealVisibility={tableVisibility}>
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeader
              ref={headerRef}
              revealVisibility={columnVisibility}
              tabIndex={tabIndex}
              sorted={sorted}
              filtered={filtered}
              highlight={highlight}>
              <Table.ColumnHeaderContent>
                <Table.ColumnHeaderMain>名称</Table.ColumnHeaderMain>
                <Table.ColumnHeaderAside>
                  {withReveal ? (
                    <Table.ColumnHeaderReveal
                      visibility={revealVisibility}
                      {...(revealDataVisibility === undefined ? {} : { 'data-visibility': revealDataVisibility })}>
                      <button type="button">菜单</button>
                    </Table.ColumnHeaderReveal>
                  ) : null}
                </Table.ColumnHeaderAside>
              </Table.ColumnHeaderContent>
            </Table.ColumnHeader>
          </Table.Row>
        </Table.Header>
      </Table.Content>
    </Table.Root>
  )
}

afterEach(cleanup)

describe('Table.Cell column highlight', () => {
  it('highlight 落 data-column-highlighted，未开启时不输出', () => {
    const cell = (highlight: boolean) => (
      <Table.Root>
        <Table.Content>
          <Table.Body>
            <Table.Row>
              <TableCell highlight={highlight}>内容</TableCell>
            </Table.Row>
          </Table.Body>
        </Table.Content>
      </Table.Root>
    )
    const { container, rerender } = render(cell(true))
    expect(container.querySelector('td')?.hasAttribute('data-column-highlighted')).toBe(true)
    rerender(cell(false))
    expect(container.querySelector('td')?.hasAttribute('data-column-highlighted')).toBe(false)
  })
})

describe('Table.ColumnHeader reveal focusability', () => {
  it('无 Reveal 时列头不进入 Tab 顺序', () => {
    const { getByRole } = render(<TableHeaderProbe />)
    const header = getByRole('columnheader')

    expect(header.hasAttribute('tabindex')).toBe(false)
    expect(header.getAttribute('data-reveal-visibility')).toBe('auto')
  })

  it('Reveal 挂载后列头成为聚焦入口，显式 tabIndex 优先', () => {
    const { getByRole } = render(<TableHeaderProbe withReveal tabIndex={-1} />)
    const header = getByRole('columnheader')

    expect(header.tabIndex).toBe(-1)
  })

  it('Reveal 存在且未显式指定 tabIndex 时自动为 0', () => {
    const { getByRole } = render(<TableHeaderProbe withReveal />)

    expect(getByRole('columnheader').tabIndex).toBe(0)
  })

  it('ref 经 ...props 透传到 th', () => {
    const ref = createRef<HTMLTableCellElement>()
    const { getByRole } = render(<TableHeaderProbe headerRef={ref} />)

    expect(ref.current).toBe(getByRole('columnheader'))
  })

  it('sorted/filtered/highlight 自动下发到列头容器', () => {
    const { getByRole, container } = render(<TableHeaderProbe withReveal sorted="asc" filtered highlight />)
    const header = getByRole('columnheader')
    const main = container.querySelector('[data-table-column-header-main]')
    const aside = container.querySelector('[data-table-column-header-aside]')
    const reveal = container.querySelector('[data-table-column-header-reveal]')

    expect(header.getAttribute('data-sorted')).toBe('asc')
    expect(header.hasAttribute('data-filtered')).toBe(true)
    expect(header.hasAttribute('data-column-highlighted')).toBe(true)
    expect(main?.getAttribute('data-sorted')).toBe('asc')
    expect(main?.hasAttribute('data-filtered')).toBe(true)
    expect(main?.hasAttribute('data-column-highlighted')).toBe(true)
    expect(aside?.getAttribute('data-sorted')).toBe('asc')
    expect(aside?.hasAttribute('data-column-highlighted')).toBe(true)
    expect(reveal?.getAttribute('data-sorted')).toBe('asc')
    expect(reveal?.hasAttribute('data-column-highlighted')).toBe(true)
  })
})

describe('Table.ColumnHeaderReveal visibility priority', () => {
  it('脱离列头使用时抛错', () => {
    expect(() => render(<Table.ColumnHeaderReveal>菜单</Table.ColumnHeaderReveal>)).toThrow(/TableColumnHeader/)
  })

  it('表级 always 下发到 Reveal', () => {
    const { container } = render(<TableHeaderProbe withReveal tableVisibility="always" />)
    const reveal = container.querySelector('[data-table-column-header-reveal]')

    expect(reveal?.getAttribute('data-visibility')).toBe('always')
  })

  it('列级 auto 覆盖表级 always', () => {
    const { container } = render(<TableHeaderProbe withReveal tableVisibility="always" columnVisibility="auto" />)
    const reveal = container.querySelector('[data-table-column-header-reveal]')

    expect(reveal?.getAttribute('data-visibility')).toBe('auto')
  })

  it('Reveal 级 always 覆盖表/列默认', () => {
    const { container } = render(
      <TableHeaderProbe withReveal tableVisibility="auto" columnVisibility="auto" revealVisibility="always" />,
    )
    const reveal = container.querySelector('[data-table-column-header-reveal]')

    expect(reveal?.getAttribute('data-visibility')).toBe('always')
  })

  it('应用层 data-visibility 覆盖组件默认', () => {
    const { container } = render(
      <TableHeaderProbe withReveal tableVisibility="auto" columnVisibility="auto" revealDataVisibility="always" />,
    )
    const reveal = container.querySelector('[data-table-column-header-reveal]')

    expect(reveal?.getAttribute('data-visibility')).toBe('always')
  })
})
