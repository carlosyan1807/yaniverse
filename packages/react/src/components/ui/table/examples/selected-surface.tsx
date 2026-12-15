import { Table } from '#/components/index.ts'

import { DATA, ScrollAreaDemo } from './shared.tsx'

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
            <Table.Body>
              <Table.Row data-selected>
                <Table.Cell>John (selected, no ring)</Table.Cell>
                <Table.Cell>New York</Table.Cell>
              </Table.Row>
              <Table.Row>
                <Table.Cell>Jane</Table.Cell>
                <Table.Cell>London</Table.Cell>
              </Table.Row>
              <Table.Row data-selected>
                <Table.Cell>Bob (selected, no ring)</Table.Cell>
                <Table.Cell>Harbin</Table.Cell>
              </Table.Row>
            </Table.Body>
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
            <Table.Body selectedStyle="surface">
              <Table.Row data-selected>
                <Table.Cell>John (selected, ring)</Table.Cell>
                <Table.Cell>New York</Table.Cell>
              </Table.Row>
              <Table.Row>
                <Table.Cell>Jane</Table.Cell>
                <Table.Cell>London</Table.Cell>
              </Table.Row>
              <Table.Row data-selected>
                <Table.Cell>Bob (selected, ring)</Table.Cell>
                <Table.Cell>Harbin</Table.Cell>
              </Table.Row>
            </Table.Body>
          </Table.Content>
        </ScrollAreaDemo>
      </Table.Root>
      <div className="grid grid-cols-2 gap-6">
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
                {DATA.map((person) => (
                  <Table.Row key={person.name} data-selected>
                    <Table.Cell>{person.name} (all selected, no ring)</Table.Cell>
                    <Table.Cell>{person.city}</Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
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
              <Table.Body selectedStyle="surface">
                {DATA.map((person) => (
                  <Table.Row key={person.name} data-selected>
                    <Table.Cell>{person.name} (all selected, ring)</Table.Cell>
                    <Table.Cell>{person.city}</Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Content>
          </ScrollAreaDemo>
        </Table.Root>
      </div>
    </div>
  )
}
