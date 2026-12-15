import { useState } from 'react'

import { IconArrowDown, IconArrowUp, IconChevronDown, IconChevronUp } from '#/components/icons/index.ts'
import { Table } from '#/components/index.ts'

import { ScrollAreaDemo } from './shared.tsx'

export default function Example() {
  const [sorted, setSorted] = useState<false | 'asc' | 'desc'>(false)
  const cycle = () => setSorted((current) => (current === false ? 'asc' : current === 'asc' ? 'desc' : false))
  const label = sorted === false ? 'Unsorted' : sorted === 'asc' ? 'Ascending' : 'Descending'

  return (
    <Table.Root>
      <ScrollAreaDemo>
        <Table.Content>
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeader sortable sorted={sorted} highlight={Boolean(sorted)}>
                <Table.ColumnHeaderContent>
                  <Table.ColumnHeaderMain>
                    <button
                      type="button"
                      onClick={cycle}
                      className="inline-flex items-center gap-1 font-medium text-ink outline-none focus-visible:text-ink-dim">
                      Name ({label})
                    </button>
                    <Table.SortIndicator sorted={sorted} />
                  </Table.ColumnHeaderMain>
                </Table.ColumnHeaderContent>
              </Table.ColumnHeader>
              <Table.ColumnHeader sortable sorted="asc">
                <span className="inline-flex items-center gap-1 font-medium text-ink">Icon override</span>
                <Table.SortIndicator
                  sorted="asc"
                  icons={{
                    asc: <IconArrowUp className="size-[1em]" />,
                    desc: <IconArrowDown className="size-[1em]" />,
                  }}
                />
              </Table.ColumnHeader>
              <Table.ColumnHeader sortable sorted="desc">
                <span className="inline-flex items-center gap-1 font-medium text-ink">Function children</span>
                <Table.SortIndicator sorted="desc">
                  {(direction) =>
                    direction === 'asc' ? (
                      <IconArrowUp className="size-[1em]" />
                    ) : (
                      <IconArrowDown className="size-[1em]" />
                    )
                  }
                </Table.SortIndicator>
              </Table.ColumnHeader>
              <Table.ColumnHeader sortable sorted="asc">
                <span className="inline-flex items-center gap-1 font-medium text-ink">Parts</span>
                <Table.SortIndicator sorted="asc">
                  {(direction) => (
                    <>
                      <Table.SortIndicatorAsc sorted={direction}>
                        <IconChevronUp className="size-[1em]" />
                      </Table.SortIndicatorAsc>
                      <Table.SortIndicatorDesc sorted={direction}>
                        <IconChevronDown className="size-[1em]" />
                      </Table.SortIndicatorDesc>
                    </>
                  )}
                </Table.SortIndicator>
              </Table.ColumnHeader>
              <Table.ColumnHeader sortable sorted={false}>
                <span className="inline-flex items-center gap-1 font-medium text-ink">Sortable unsorted</span>
                <Table.SortIndicator sorted={false} />
              </Table.ColumnHeader>
              <Table.ColumnHeader>
                <span className="inline-flex items-center gap-1 font-medium text-ink">Not sortable</span>
              </Table.ColumnHeader>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            <Table.Row>
              <Table.Cell>Current: {label}</Table.Cell>
              <Table.Cell>Override inherits currentColor</Table.Cell>
              <Table.Cell>Receives sorted, branches itself</Table.Cell>
              <Table.Cell>Parts receive sorted and light up</Table.Cell>
              <Table.Cell>aria-sort=none</Table.Cell>
              <Table.Cell>no aria-sort</Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table.Content>
      </ScrollAreaDemo>
    </Table.Root>
  )
}
