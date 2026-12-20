import type { ReactNode } from 'react'
import { Fragment } from 'react'

import { cn } from '@yaniverse/design/styling'

export interface StoryGridAxis<T extends string = string> {
  name?: string
  values: readonly T[]
}

export interface StoryGridProps<TRow extends string, TCol extends string> {
  rows: StoryGridAxis<TRow>
  cols: StoryGridAxis<TCol>
  renderCell: (row: TRow, col: TCol) => ReactNode
  className?: string
}

export function StoryGrid<TRow extends string, TCol extends string>({
  rows: rowAxis,
  cols: colAxis,
  renderCell,
  className,
}: StoryGridProps<TRow, TCol>) {
  return (
    <div
      className={cn('grid', className)}
      style={{ gridTemplateColumns: `auto repeat(${colAxis.values.length}, minmax(0, 1fr))` }}>
      <div
        className={cn(
          'flex items-end justify-center border-e border-seam py-2 pe-3 font-semibold text-ink-dim',
          colAxis.name && 'row-span-2',
        )}>
        {rowAxis.name}
      </div>
      {colAxis.name ? (
        <div className="col-span-full col-start-2 flex items-center justify-center border-b border-dashed border-seam py-2 font-semibold text-ink-dim">
          {colAxis.name}
        </div>
      ) : null}
      {colAxis.values.map((col) => (
        <div key={col} className="border-b border-seam px-3 py-2 text-center text-sm text-ink-dim">
          {col}
        </div>
      ))}
      {rowAxis.values.map((row) => (
        <Fragment key={row}>
          <div className="flex h-full items-center justify-end border-e border-seam py-2 pe-3 text-sm text-ink-dim">
            {row}
          </div>
          {colAxis.values.map((col) => (
            <div key={col} className="flex justify-center p-2">
              {renderCell(row, col)}
            </div>
          ))}
        </Fragment>
      ))}
    </div>
  )
}
