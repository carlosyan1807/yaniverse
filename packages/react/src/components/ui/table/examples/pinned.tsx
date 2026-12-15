import { Table } from '#/components/index.ts'

import { DATA, ScrollAreaDemo } from './shared.tsx'

export default function Example() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="text-sm text-ink-dim">Structure + edge shadow (data-pinned-edge)</p>
        <div className="max-w-xl">
          <Table.Root>
            <ScrollAreaDemo>
              <Table.Content>
                <Table.Header>
                  <Table.Row>
                    <Table.ColumnHeader pinned="start" data-pinned-edge="start" style={{ insetInlineStart: 0 }}>
                      Name (pinned start)
                    </Table.ColumnHeader>
                    <Table.ColumnHeader>Age</Table.ColumnHeader>
                    <Table.ColumnHeader>City</Table.ColumnHeader>
                    <Table.ColumnHeader>Notes</Table.ColumnHeader>
                    <Table.ColumnHeader pinned="end" data-pinned-edge="end" style={{ insetInlineEnd: 0 }}>
                      Actions (pinned end)
                    </Table.ColumnHeader>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {DATA.map((person) => (
                    <Table.Row key={person.name}>
                      <Table.Cell pinned="start" data-pinned-edge="start" style={{ insetInlineStart: 0 }}>
                        {person.name}
                      </Table.Cell>
                      <Table.Cell>{person.age}</Table.Cell>
                      <Table.Cell>{person.city}</Table.Cell>
                      <Table.Cell>Notes notes notes</Table.Cell>
                      <Table.Cell pinned="end" data-pinned-edge="end" style={{ insetInlineEnd: 0 }}>
                        Edit
                      </Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table.Content>
            </ScrollAreaDemo>
          </Table.Root>
        </div>
      </div>
      <div>
        <p className="text-sm text-ink-dim">Fixed-width content forces horizontal scroll</p>
        <div className="max-w-xl">
          <Table.Root>
            <ScrollAreaDemo>
              <Table.Content style={{ minWidth: 640 }}>
                <Table.Header>
                  <Table.Row>
                    <Table.ColumnHeader pinned="start" data-pinned-edge="start" style={{ insetInlineStart: 0 }}>
                      Name (pinned start)
                    </Table.ColumnHeader>
                    <Table.ColumnHeader>Age</Table.ColumnHeader>
                    <Table.ColumnHeader>City</Table.ColumnHeader>
                    <Table.ColumnHeader>Notes</Table.ColumnHeader>
                    <Table.ColumnHeader pinned="end" data-pinned-edge="end" style={{ insetInlineEnd: 0 }}>
                      Actions (pinned end)
                    </Table.ColumnHeader>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {DATA.map((person) => (
                    <Table.Row key={person.name}>
                      <Table.Cell pinned="start" data-pinned-edge="start" style={{ insetInlineStart: 0 }}>
                        {person.name}
                      </Table.Cell>
                      <Table.Cell>{person.age}</Table.Cell>
                      <Table.Cell>{person.city}</Table.Cell>
                      <Table.Cell>Notes notes notes</Table.Cell>
                      <Table.Cell pinned="end" data-pinned-edge="end" style={{ insetInlineEnd: 0 }}>
                        Edit
                      </Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table.Content>
            </ScrollAreaDemo>
          </Table.Root>
        </div>
      </div>
    </div>
  )
}
