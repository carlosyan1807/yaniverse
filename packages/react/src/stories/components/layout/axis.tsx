import type { ReactNode } from 'react'
import { Fragment } from 'react'

import { cn } from '@yaniverse/design/styling'

export interface StoryAxisProps<T extends string> {
  name?: string
  values: readonly T[]
  orientation?: 'horizontal' | 'vertical'
  renderItem: (value: T) => ReactNode
  className?: string
}

export function StoryAxis<T extends string>({
  name,
  values,
  orientation = 'vertical',
  renderItem,
  className,
}: StoryAxisProps<T>) {
  if (orientation === 'horizontal') {
    const hasName = Boolean(name)

    return (
      <div
        className={cn('grid', className)}
        style={{
          gridTemplateColumns: hasName
            ? `auto repeat(${values.length}, minmax(0, 1fr))`
            : `repeat(${values.length}, minmax(0, 1fr))`,
          gridTemplateRows: 'auto auto auto',
        }}>
        {hasName ? (
          <div className="row-span-full flex items-center justify-start border-e border-seam px-3 py-2 font-semibold text-ink-dim">
            {name}
          </div>
        ) : null}
        {values.map((value) => (
          <div key={value} className="px-3 py-2 text-center text-sm text-ink-dim">
            {value}
          </div>
        ))}
        <div className={cn('border-b border-seam', hasName ? 'col-start-2 -col-end-1' : 'col-span-full')} />
        {values.map((value) => (
          <div key={value} className="flex justify-center p-2">
            {renderItem(value)}
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className={cn('grid', className)} style={{ gridTemplateColumns: 'auto minmax(0, 1fr)' }}>
      {name ? (
        <div className="col-span-full flex items-center justify-start border-b border-seam py-2 font-semibold text-ink-dim">
          {name}
        </div>
      ) : null}
      {values.map((value) => (
        <Fragment key={value}>
          <div className="flex h-full items-center justify-end border-e border-seam py-2 pe-3 text-sm text-ink-dim">
            {value}
          </div>
          <div className="flex items-center justify-start p-2">{renderItem(value)}</div>
        </Fragment>
      ))}
    </div>
  )
}
