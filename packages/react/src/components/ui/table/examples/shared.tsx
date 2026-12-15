import type { ComponentProps, ReactNode } from 'react'

import { ScrollArea, Table } from '#/components/index.ts'

export type Person = { name: string; age: number; city: string }

export const DATA: Person[] = [
  { name: 'John', age: 28, city: 'New York' },
  { name: 'Jane', age: 34, city: 'London' },
  { name: 'Bob', age: 22, city: 'Tokyo' },
  { name: 'Alice', age: 41, city: 'Paris' },
]

export function ScrollAreaDemo({ children }: { children: ReactNode }) {
  return (
    <ScrollArea.Root gutter offsetX="xs" className="relative h-full min-h-0 w-full">
      <ScrollArea.Viewport>
        <ScrollArea.Content>{children}</ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar orientation="horizontal" className="ms-0" />
      <ScrollArea.Scrollbar orientation="vertical" />
    </ScrollArea.Root>
  )
}

export function StaticTable({
  columnHeaderProps = {},
  cellProps = {},
  rootProps = {},
  striped = false,
}: {
  columnHeaderProps?: ComponentProps<typeof Table.ColumnHeader>
  cellProps?: ComponentProps<typeof Table.Cell>
  rootProps?: ComponentProps<typeof Table.Root>
  striped?: boolean
}) {
  return (
    <Table.Root {...rootProps}>
      <ScrollAreaDemo>
        <Table.Content>
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeader {...columnHeaderProps}>Name</Table.ColumnHeader>
              <Table.ColumnHeader {...columnHeaderProps}>Age</Table.ColumnHeader>
              <Table.ColumnHeader {...columnHeaderProps}>City</Table.ColumnHeader>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {DATA.map((person, index) => (
              <Table.Row key={person.name} data-parity={striped && index % 2 === 1 ? 'even' : undefined}>
                <Table.Cell {...cellProps}>{person.name}</Table.Cell>
                <Table.Cell {...cellProps}>{person.age}</Table.Cell>
                <Table.Cell {...cellProps}>{person.city}</Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Content>
      </ScrollAreaDemo>
    </Table.Root>
  )
}
