import { Table } from '#/components/index.ts'

import { ScrollAreaDemo } from './shared.tsx'

export default function Example() {
  return (
    <Table.Root>
      <ScrollAreaDemo>
        <Table.Content>
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeader sorted="asc" highlight>
                <Table.ColumnHeaderContent>
                  <Table.ColumnHeaderMain>
                    <span className="inline-flex items-center gap-1 font-medium">
                      <span>Name (sorted)</span>
                      <Table.SortIndicator sorted="asc" />
                    </span>
                  </Table.ColumnHeaderMain>
                  <Table.ColumnHeaderAside>
                    <Table.ColumnHeaderReveal>
                      <button type="button" className="text-xs text-ink-dim" aria-label="Name column actions">
                        ⋯
                      </button>
                    </Table.ColumnHeaderReveal>
                  </Table.ColumnHeaderAside>
                </Table.ColumnHeaderContent>
              </Table.ColumnHeader>
              <Table.ColumnHeader>
                <Table.ColumnHeaderContent>
                  <Table.ColumnHeaderMain>
                    <span>Age</span>
                  </Table.ColumnHeaderMain>
                  <Table.ColumnHeaderAside>
                    <Table.ColumnHeaderReveal>
                      <button type="button" className="text-xs text-ink-dim" aria-label="Age column actions">
                        ⋯
                      </button>
                    </Table.ColumnHeaderReveal>
                  </Table.ColumnHeaderAside>
                </Table.ColumnHeaderContent>
              </Table.ColumnHeader>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            <Table.Row>
              <Table.Cell highlight>John</Table.Cell>
              <Table.Cell>28</Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table.Content>
      </ScrollAreaDemo>
    </Table.Root>
  )
}
