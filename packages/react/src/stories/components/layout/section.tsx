import type { ComponentProps } from 'react'

import { cn } from '@yaniverse/design/styling'

export interface StorySectionProps extends ComponentProps<'section'> {
  title?: string
  description?: string
}

export function StorySection(props: StorySectionProps) {
  const { title, description, children, className, ...restProps } = props

  // items-start：子元素自然宽左对齐——flex item 会被 block 化（inline-flex→flex），
  // 缺省 stretch 会把触发器（如 Menu.Trigger）拉成全宽，进而带偏浮层箭头定位。
  return (
    <section className={cn('flex min-w-80 flex-col items-start gap-4', className)} {...restProps}>
      {title || description ? (
        <div className="flex flex-col gap-1">
          {title ? <h3 className="text-sm font-medium text-ink">{title}</h3> : null}
          {description ? <p className="max-w-prose text-sm text-ink-dim">{description}</p> : null}
        </div>
      ) : null}
      {children}
    </section>
  )
}
