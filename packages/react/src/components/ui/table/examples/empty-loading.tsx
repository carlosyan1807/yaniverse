import { Table } from '#/components/index.ts'

import { ScrollAreaDemo } from './shared.tsx'

export default function Example() {
  return (
    <div className="flex flex-col gap-4">
      <Table.Root>
        <ScrollAreaDemo>
          <Table.Content>
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader>Name</Table.ColumnHeader>
                <Table.ColumnHeader>City</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Empty colSpan={2} />
          </Table.Content>
        </ScrollAreaDemo>
      </Table.Root>
      <Table.Root>
        <ScrollAreaDemo>
          <Table.Content>
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader>Name</Table.ColumnHeader>
                <Table.ColumnHeader>City</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              <Table.Row>
                <Table.Cell>John</Table.Cell>
                <Table.Cell>New York</Table.Cell>
              </Table.Row>
            </Table.Body>
          </Table.Content>
        </ScrollAreaDemo>
        <Table.Loading show />
      </Table.Root>
    </div>
  )
}
