'use client'

import { Children, isValidElement } from 'react'

import { warning } from '#/utils/warning.ts'

import type { IndicatorProps, ListProps } from './primitives.ts'
import { Indicator, List, partAttrs, useSegmentGroupContext } from './primitives.ts'

export interface SegmentGroupListProps extends ListProps {
  /**
   * 自定义滑块指示器配置；`false` 关闭内置指示器。
   *
   * 自绘 `SegmentGroup.Indicator` 时须关闭，避免两个滑块叠加。
   */
  indicator?: IndicatorProps | false
}

/**
 * 承载底色与内置滑块指示器。
 *
 * `asChild` 时不注入指示器，由调用方自行组合。
 *
 * @element div
 */
export function SegmentGroupList({ asChild, children, indicator, ...rest }: SegmentGroupListProps) {
  const api = useSegmentGroupContext()
  // api 面没有 orientation（zag connect 的 return 只有 value/setValue/get*Props），
  // getRootProps 是机器侧唯一读法；Root 与 RootProvider 两条装配路径都覆盖
  const orientation = (api.getRootProps() as { 'data-orientation'?: 'horizontal' | 'vertical' })['data-orientation']

  // 双滑块诊断：内置与自传同时存在 = 两个 absolute 指示器叠在一起
  if (
    indicator !== false &&
    Children.toArray(children).some((child) => isValidElement(child) && child.type === Indicator)
  ) {
    warning(
      'SegmentGroupList',
      '已内置 indicator：再传 <SegmentGroup.Indicator> 会叠加两个滑块；自定义请传 indicator={false}',
    )
  }

  // 底色与偏移参照都归本件：zag 以 List 为 offsetParent 量取指示器的 offsetLeft/offsetTop。
  return (
    <List {...partAttrs.list} asChild={asChild} data-orientation={orientation} {...rest}>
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

SegmentGroupList.displayName = 'SegmentGroupList'
