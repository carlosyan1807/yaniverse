'use client'

import type { IndicatorProps, ListProps } from './primitives.ts'
import { Indicator, List } from './primitives.ts'

export interface TocListProps extends ListProps {
  /** 自定义指示器配置；`false` 关闭内置指示器。 */
  indicator?: IndicatorProps | false
}

/**
 * 内置滑块指示器。
 *
 * `asChild` 时不自动注入指示器，由调用方自行组合 `Toc.Indicator`。
 *
 * @element ul
 */
export function TocList({ asChild, children, indicator, ...rest }: TocListProps) {
  return (
    <List asChild={asChild} {...rest}>
      {asChild ? (
        children
      ) : (
        <>
          {children}
          {indicator !== false && <Indicator {...indicator} />}
        </>
      )}
    </List>
  )
}

TocList.displayName = 'TocList'
