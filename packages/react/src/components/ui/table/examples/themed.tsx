import type { CSSProperties } from 'react'

import { Table } from '#/components/index.ts'

import { ScrollAreaDemo } from './shared.tsx'

export default function Example() {
  return (
    <Table.Root
      style={
        {
          '--color-primary': 'oklch(62% 0.22 25)',
          '--table-row-selected-bg': 'color-mix(in srgb, var(--color-primary) 12%, transparent)',
          '--table-body-bg': 'var(--color-surface)',
        } as CSSProperties
      }>
      <ScrollAreaDemo>
        <Table.Content>
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeader>Name</Table.ColumnHeader>
              <Table.ColumnHeader>Age</Table.ColumnHeader>
              <Table.ColumnHeader>City</Table.ColumnHeader>
            </Table.Row>
          </Table.Header>
          <Table.Body selectedStyle="surface">
            <Table.Row data-selected>
              <Table.Cell>John (red selected + ring)</Table.Cell>
              <Table.Cell>28</Table.Cell>
              <Table.Cell>New York</Table.Cell>
            </Table.Row>
            <Table.Row data-parity="even">
              <Table.Cell>Jane</Table.Cell>
              <Table.Cell>34</Table.Cell>
              <Table.Cell>London</Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table.Content>
      </ScrollAreaDemo>
    </Table.Root>
  )
}
