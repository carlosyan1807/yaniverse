import { tableRecipe } from '@yaniverse/design/recipes'

import type { TableProps } from '#/components/index.ts'
import { Table } from '#/components/index.ts'

import { ScrollAreaDemo } from './shared.tsx'

const selectedStyleOptions = Object.keys(
  tableRecipe.variants.selectedStyle,
) as (keyof typeof tableRecipe.variants.selectedStyle)[]
const selectedIntentOptions = Object.keys(
  tableRecipe.variants.selectedIntent,
) as (keyof typeof tableRecipe.variants.selectedIntent)[]

type SelectedDemoProps = TableProps & { label: string }

function SelectedDemo({ label, ...rootProps }: SelectedDemoProps) {
  return (
    <Table.Root {...rootProps}>
      <ScrollAreaDemo>
        <Table.Content>
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeader>{label}</Table.ColumnHeader>
              <Table.ColumnHeader>City</Table.ColumnHeader>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            <Table.Row data-selected>
              <Table.Cell>John (selected)</Table.Cell>
              <Table.Cell>New York</Table.Cell>
            </Table.Row>
            <Table.Row>
              <Table.Cell>Jane</Table.Cell>
              <Table.Cell>London</Table.Cell>
            </Table.Row>
            <Table.Row data-selected>
              <Table.Cell>Bob (selected)</Table.Cell>
              <Table.Cell>Tokyo</Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table.Content>
      </ScrollAreaDemo>
    </Table.Root>
  )
}

export default function Example() {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-6">
        {selectedStyleOptions.map((style) => (
          <SelectedDemo key={style} label={`selectedStyle="${style}"`} selectedStyle={style} />
        ))}
      </div>
      <div className="grid grid-cols-3 gap-6">
        {selectedIntentOptions.map((intent) => (
          <SelectedDemo
            key={intent}
            label={`selectedIntent="${intent}"`}
            selectedStyle="surface"
            selectedIntent={intent}
          />
        ))}
      </div>
      <SelectedDemo
        label="Custom accent bar"
        selectedStyle="none"
        classNames={{
          body: '[&>tr[data-selected]>td:first-child]:shadow-[inset_3px_0_0_0_var(--color-primary)] [&>tr[data-selected]>td]:bg-[color-mix(in_srgb,var(--color-primary-ui)_45%,transparent)]',
        }}
      />
    </div>
  )
}
