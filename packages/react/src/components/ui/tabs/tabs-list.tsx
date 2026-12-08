'use client'

import type { IndicatorProps, ListProps } from './primitives.ts'
import { Indicator, List } from './primitives.ts'
export interface TabsListProps extends ListProps {
  /** 自定义指示器配置；`false` 关闭内置指示器。 */
  indicator?: IndicatorProps | false
}

/**
 * 内置滑块指示器。
 *
 * `asChild` 时不自动注入指示器，由调用方自行组合 `Tabs.Indicator`。
 *
 * @element div
 */
export function TabsList({ asChild, children, indicator, ...rest }: TabsListProps) {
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

TabsList.displayName = 'TabsList'
