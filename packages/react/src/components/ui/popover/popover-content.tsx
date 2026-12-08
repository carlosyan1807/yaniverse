'use client'

import { useConfigSelector } from '#/providers/config/index.ts'
import { warning } from '#/utils/warning.ts'

import type { PortalProps } from '../portal/index.ts'
import { Portal } from '../portal/index.ts'
import type { ContentProps } from './primitives.ts'
import { Arrow, ArrowTip, Content, Positioner } from './primitives.ts'

export interface PopoverContentProps extends ContentProps {
  /** 是否显示箭头；未传时读取 ConfigProvider，默认 true。 */
  showArrow?: boolean
  /** Portal 配置；不传使用默认挂载点。 */
  portal?: PortalProps
}

/**
 * 内置 Portal 与定位容器，并可按配置注入箭头。
 *
 * @element div
 */
export function PopoverContent({ asChild, children, portal, showArrow, ...rest }: PopoverContentProps) {
  const configShowArrow = useConfigSelector((config) => config.popover.showArrow)
  const shouldShowArrow = showArrow ?? configShowArrow

  if (asChild && showArrow === true) {
    warning(
      'PopoverContent',
      'asChild 下不内置箭头（宿主整件替换）；请在自己的宿主里放 <Popover.Arrow><Popover.ArrowTip /></Popover.Arrow>。',
    )
  }

  return (
    <Portal portal={portal}>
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
    </Portal>
  )
}

PopoverContent.displayName = 'PopoverContent'
