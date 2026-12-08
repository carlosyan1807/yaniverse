// @vitest-environment jsdom

import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import { Table } from './index.ts'

afterEach(cleanup)

describe('Table.ColumnGroup / Table.Column', () => {
  it('渲染原生 colgroup/col，宽度只走显式 style', () => {
    const { container } = render(
      <Table.Root>
        <Table.Content>
          <Table.ColumnGroup>
            <Table.Column style={{ width: 120 }} />
            <Table.Column />
          </Table.ColumnGroup>
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeader>姓名</Table.ColumnHeader>
              <Table.ColumnHeader>年龄</Table.ColumnHeader>
            </Table.Row>
          </Table.Header>
        </Table.Content>
      </Table.Root>,
    )

    const colgroup = container.querySelector('colgroup')
    const columns = container.querySelectorAll('col')

    expect(colgroup).not.toBeNull()
    expect(columns).toHaveLength(2)
    expect(columns[0]?.style.width).toBe('120px')
    expect(columns[1]?.getAttribute('style')).toBeNull()
  })
})
