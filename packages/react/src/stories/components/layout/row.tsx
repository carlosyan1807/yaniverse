import type { ComponentProps } from 'react'

import { cn } from '@yaniverse/design/styling'

export interface StoryRowProps extends ComponentProps<'div'> {}

export function StoryRow(props: StoryRowProps) {
  const { children, className, ...restProps } = props

  return (
    <div className={cn('flex flex-wrap items-start gap-8', className)} {...restProps}>
      {children}
    </div>
  )
}
