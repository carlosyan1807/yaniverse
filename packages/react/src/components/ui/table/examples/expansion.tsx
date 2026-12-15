import { Fragment, useState } from 'react'

import { Table } from '#/components/index.ts'

import { DATA, ScrollAreaDemo } from './shared.tsx'

export default function Example() {
  const [controlled, setControlled] = useState<string[]>(['Jane'])
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-ink-dim">Uncontrolled: click the trigger to toggle</p>
      <Table.Root>
        <ScrollAreaDemo>
          <Table.Content defaultExpandedValue={['John']}>
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader>Name</Table.ColumnHeader>
                <Table.ColumnHeader>City</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {DATA.map((person) => (
                <Fragment key={person.name}>
                  <Table.Row rowId={person.name}>
                    <Table.Cell>
                      <Table.ExpandTrigger rowId={person.name} />
                      {person.name}
                    </Table.Cell>
                    <Table.Cell>{person.city}</Table.Cell>
                  </Table.Row>
                  <Table.ExpandableContent rowId={person.name} colSpan={2}>
                    <div className="px-4 py-3 text-sm text-ink-dim">
                      {person.name}, {person.age}, from {person.city}.
                    </div>
                  </Table.ExpandableContent>
                </Fragment>
              ))}
            </Table.Body>
          </Table.Content>
        </ScrollAreaDemo>
      </Table.Root>
      <p className="text-sm text-ink-dim">Controlled: external state</p>
      <div className="flex gap-2">
        <button type="button" onClick={() => setControlled(DATA.map((p) => p.name))}>
          Expand all
        </button>
        <button type="button" onClick={() => setControlled([])}>
          Collapse all
        </button>
      </div>
      <Table.Root>
        <ScrollAreaDemo>
          <Table.Content expandedValue={controlled} onExpandedChange={setControlled}>
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader>Name</Table.ColumnHeader>
                <Table.ColumnHeader>City</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {DATA.map((person) => (
                <Fragment key={person.name}>
                  <Table.Row rowId={person.name}>
                    <Table.Cell>
                      <Table.ExpandTrigger rowId={person.name} />
                      {person.name}
                    </Table.Cell>
                    <Table.Cell>{person.city}</Table.Cell>
                  </Table.Row>
                  <Table.ExpandableContent rowId={person.name} colSpan={2}>
                    <div className="px-4 py-3 text-sm text-ink-dim">Details: {person.name}</div>
                  </Table.ExpandableContent>
                </Fragment>
              ))}
            </Table.Body>
          </Table.Content>
        </ScrollAreaDemo>
      </Table.Root>
    </div>
  )
}
