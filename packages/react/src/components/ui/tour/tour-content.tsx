'use client'

import { useConfigSelector } from '#/providers/config/index.ts'
import { warning } from '#/utils/warning.ts'

import type { ContentProps } from './primitives.ts'
import { Arrow, ArrowTip, Content, Positioner } from './primitives.ts'

export interface TourContentProps extends ContentProps {
  showArrow?: boolean
}

/**
 * `asChild` 时不内置 arrow（单元素约束），箭头需自拼。
 *
 * @element div
 */
export function TourContent({ asChild, children, showArrow, ...rest }: TourContentProps) {
  const configShowArrow = useConfigSelector((config) => config.tour.showArrow)
  const shouldShowArrow = showArrow ?? configShowArrow

  if (asChild && showArrow === true) {
    warning(
      'TourContent',
      'asChild 下不内置箭头（宿主整件替换）；请在自己的宿主里放 <Tour.Arrow><Tour.ArrowTip /></Tour.Arrow>。',
    )
  }

  return (
    <Positioner>
      <Content asChild={asChild} {...rest}>
        {asChild ? (
          children
        ) : (
          <>
            {children}
            {shouldShowArrow && (
              <Arrow>
                <ArrowTip />
              </Arrow>
            )}
          </>
        )}
      </Content>
    </Positioner>
  )
}

TourContent.displayName = 'TourContent'
