import type { ComponentProps } from 'react'

import { cn } from '@yaniverse/design/styling'

// 模板约束：description 里枚举 recipe 轴名时照抄 xxxOptions 数组的顺序与拼写；
// recipe 变轴时连带改 description（与 KB 档案更新同一批，不另设生成器）。

type SectionProps = {
  title?: string
  description?: string
}

export type StorySectionProps = ComponentProps<'section'> & SectionProps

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

export type StoryRowProps = ComponentProps<'div'>

export function StoryRow(props: StoryRowProps) {
  const { children, className, ...restProps } = props

  return (
    <div className={cn('flex flex-wrap items-start gap-8', className)} {...restProps}>
      {children}
    </div>
  )
}

type GridProps = {
  columns?: number
}

export type StoryGridProps = ComponentProps<'div'> & GridProps

export function StoryGrid(props: StoryGridProps) {
  const { columns = 2, children, className, style, ...restProps } = props

  return (
    <div
      className={cn('grid items-start gap-6', className)}
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, max-content))`, ...style }}
      {...restProps}>
      {children}
    </div>
  )
}
