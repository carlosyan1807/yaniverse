import type { ComponentProps } from 'react'

import { cn } from '@yaniverse/design/styling'

type Props = {
  background?: string
  foreground?: string
}

export type SwatchProps = ComponentProps<'div'> & Props

export function Swatch(props: SwatchProps) {
  const { children, className, background, foreground, ...restProps } = props

  return (
    <div className={cn('', className)} {...restProps}>
      {children}
    </div>
  )
}
