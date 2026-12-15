import { Table } from '#/components/index.ts'

import { ScrollAreaDemo } from './shared.tsx'

export default function Example() {
  return (
    <Table.Root>
      <ScrollAreaDemo>
        <Table.Content defaultExpandedValue={['Jane']}>
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeader>Name</Table.ColumnHeader>
              <Table.ColumnHeader>Age</Table.ColumnHeader>
              <Table.ColumnHeader>City</Table.ColumnHeader>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            <Table.Row data-selected>
              <Table.Cell>John (selected)</Table.Cell>
              <Table.Cell>28</Table.Cell>
              <Table.Cell>New York</Table.Cell>
            </Table.Row>
            <Table.Row>
              <Table.Cell>
                <span className="flex items-center gap-1">
                  <Table.ExpandTrigger rowId="Jane" />
                  Jane
                </span>
              </Table.Cell>
              <Table.Cell>34</Table.Cell>
              <Table.Cell>London</Table.Cell>
            </Table.Row>
            <Table.ExpandableContent rowId="Jane" colSpan={3}>
              <div className="flex w-full items-center bg-success-ui p-4">Jane detail panel</div>
            </Table.ExpandableContent>
          </Table.Body>
        </Table.Content>
      </ScrollAreaDemo>
    </Table.Root>
  )
}
