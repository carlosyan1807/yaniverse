'use client'

import { useConfigSelector } from '#/providers/config/index.ts'
import { warning } from '#/utils/warning.ts'

import type { PortalProps } from '../portal/index.ts'
import { Portal } from '../portal/index.ts'
import type { ContentProps } from './primitives.ts'
import { Arrow, ArrowTip, Content, Positioner } from './primitives.ts'
export interface MenuContentProps extends ContentProps {
  /** 透传给 Portal 的配置。 */
  portal?: PortalProps
  /** 是否显示箭头；缺省读取 `menu.showArrow`。 */
  showArrow?: boolean
}

/**
 * 默认通过 Portal 渲染，可在面板内附加箭头；`asChild` 时不注入箭头。
 *
 * @element div
 */
export function MenuContent({ asChild, portal, showArrow, children, ...rest }: MenuContentProps) {
  const configShowArrow = useConfigSelector((config) => config.menu.showArrow)
  const shouldShowArrow = showArrow ?? configShowArrow

  if (asChild && showArrow === true) {
    warning(
      'MenuContent',
      'asChild 下不内置箭头（宿主整件替换）；请在自己的宿主里放 <Menu.Arrow><Menu.ArrowTip /></Menu.Arrow>。',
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

MenuContent.displayName = 'MenuContent'
