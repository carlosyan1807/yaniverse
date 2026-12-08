'use client'

import type { IndicatorProps, RootProps } from './primitives.ts'
import { Indicator, Root } from './primitives.ts'

export interface RadioGroupRootProps extends RootProps {
  indicator?: IndicatorProps | false
}

/**
 * 显式锁定默认方向：zag 机器默认 vertical（radio 语义原型竖排），此处声明即
 * 契约——上游若调整机器默认，封装行为不漂移。
 *
 * `asChild` 时不内置指示器——宿主接管 DOM 后由调用方自拼（圆点形态本就不消费指示器）。
 *
 * @element div
 */
export function RadioGroupRoot({
  asChild,
  children,
  indicator,
  orientation = 'vertical',
  ...rest
}: RadioGroupRootProps) {
  return (
    <Root asChild={asChild} orientation={orientation} {...rest}>
      {asChild ? (
        children
      ) : (
        <>
          {children}
          {indicator !== false && <Indicator {...indicator} />}
        </>
      )}
    </Root>
  )
}

RadioGroupRoot.displayName = 'RadioGroupRoot'
