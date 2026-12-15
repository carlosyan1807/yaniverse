import { Table } from '#/components/index.ts'

export default function Example() {
  return (
    <Table.Root>
      <Table.Content style={{ width: 280, tableLayout: 'fixed' }}>
        <Table.ColumnGroup>
          <Table.Column style={{ width: 160 }} />
          <Table.Column style={{ width: 120 }} />
        </Table.ColumnGroup>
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
    </Table.Root>
  )
}
