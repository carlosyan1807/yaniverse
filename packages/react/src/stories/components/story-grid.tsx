import type { ReactNode } from 'react'
import { Fragment } from 'react'

import { cn } from '@yaniverse/design/styling'

export interface StoryGridProps<TRow extends string, TCol extends string> {
  rows: readonly TRow[]
  cols: readonly TCol[]
  renderCell: (row: TRow, col: TCol) => ReactNode
  className?: string
}

export function StoryGrid<TRow extends string, TCol extends string>({
  rows,
  cols,
  renderCell,
  className,
}: StoryGridProps<TRow, TCol>) {
  return (
    <div
      className={cn('grid', className)}
      style={{ gridTemplateColumns: `auto repeat(${cols.length}, minmax(0, 1fr))` }}>
      <div className="h-full border-e border-seam" />
      {cols.map((col) => (
        <div key={col} className="px-3 py-2 text-center text-sm text-ink-dim capitalize">
          {col}
        </div>
      ))}
      <div className="col-span-full border-b border-seam" />
      {rows.map((row) => (
        <Fragment key={row}>
          <div className="flex h-full items-center justify-end border-e border-seam py-2 pe-3 text-sm text-ink-dim capitalize">
            {row}
          </div>
          {cols.map((col) => (
            <div key={col} className="flex justify-center p-2">
              {renderCell(row, col)}
            </div>
          ))}
        </Fragment>
      ))}
    </div>
  )
}
