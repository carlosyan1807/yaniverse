import type { ComponentProps, ReactNode } from 'react'
import { Fragment } from 'react'

import { cn } from '@yaniverse/design/styling'
import { isNil, isNonNullable } from '@yaniverse/toolkit'

type StoryRowOrientation = 'horizontal' | 'vertical'

type StoryRowContentProps = ComponentProps<'div'> & {
  name?: never
  values?: never
  orientation?: StoryRowOrientation
  renderItem?: never
}

type StoryRowAxisProps<T extends string> = {
  children?: never
  className?: string
  name?: string
  values: readonly T[]
  orientation?: StoryRowOrientation
  renderItem: (value: T) => ReactNode
}

export type StoryRowProps<T extends string = string> = StoryRowContentProps | StoryRowAxisProps<T>

export function StoryRow<T extends string = string>(props: StoryRowProps<T>) {
  if (isNonNullable(props.children) || isNil(props.values)) {
    const { children, className, orientation = 'horizontal', ...restProps } = props
    const { name: _name, values: _values, renderItem: _renderItem, ...divProps } = restProps

    return (
      <div
        className={cn(
          orientation === 'horizontal' ? 'flex flex-wrap items-start gap-8' : 'flex flex-col items-start gap-4',
          className,
        )}
        {...divProps}>
        {children}
      </div>
    )
  }

  const { className, name, values, orientation = 'horizontal', renderItem } = props as StoryRowAxisProps<T>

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
