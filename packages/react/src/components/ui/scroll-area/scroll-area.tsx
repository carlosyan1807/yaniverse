'use client'

import { useScrollArea } from '@ark-ui/react/scroll-area'
import type { ReactNode, Ref } from 'react'

import { withoutAsChild } from '#/components/shared/index.ts'

import { Content, Corner, RootProvider, Viewport } from './primitives.ts'
import type { ScrollAreaRootProps } from './scroll-area-root.tsx'
import { ScrollAreaScrollbar } from './scroll-area-scrollbar.tsx'

export interface ScrollAreaProps extends Omit<ScrollAreaRootProps, 'asChild'> {
  /**
   * 滚动条方向。
   *
   * @defaultValue `'vertical'`
   */
  orientations?: 'vertical' | 'horizontal' | 'both'
  /** 视口节点 ref，用于滚动命令（如 `scrollTo` / `scrollIntoView`）；视口样式走 `classNames.viewport`。 */
  viewportRef?: Ref<HTMLDivElement>
  /**
   * 文本方向；传入后同时驱动滚动方向与根节点 `dir` 属性。
   *
   * 未传时继承 ConfigProvider 的 locale 方向，也可脱离 Provider 显式指定。
   */
  dir?: 'ltr' | 'rtl' | undefined
  /** 滚动内容，渲染于视口的内容区。 */
  children?: ReactNode
}

/**
 * 内置视口、内容与滚动条，`orientations` 控制单轴或双轴（双轴时补角部）。
 *
 * 特殊装配改用组合形态（`ScrollArea.Root` / `ScrollArea.Viewport` / …）；场景样式走 `classNames` / `styles` 的 part 级覆盖（`viewport` / `scrollbar` / `thumb` / `corner`）。
 *
 * @element div
 */
export function ScrollArea(props: ScrollAreaProps) {
  const { orientations = 'vertical', viewportRef, dir, children, ...rest } = withoutAsChild(props)
  // Ark 类型层 `UseScrollAreaProps` Omit 了 dir（设计上只认 LocaleProvider），运行时 `props.dir`
  // 覆盖 Locale 默认值（Ark `use-scroll-area.js`：`{ id, dir, getRootNode, ...props }`）→ cast 仅补类型。
  const scrollArea = useScrollArea({ dir, ...rest } as Parameters<typeof useScrollArea>[0])

  // Viewport 必须包住 Content：zag 的 trackContentResize 以该组合注册尺寸观察。
  // 自绘滚动条按方向输出；滑块由 ScrollAreaScrollbar 内置（zag 要求每方向唯一）。
  // Corner 是双轴交叉口的尺寸锚点，单轴时机器置 hidden，故仅双轴渲染。
  return (
    <RootProvider value={scrollArea} dir={dir} {...rest}>
      <Viewport ref={viewportRef}>
        <Content>{children}</Content>
      </Viewport>
      {orientations !== 'horizontal' && <ScrollAreaScrollbar orientation="vertical" />}
      {orientations !== 'vertical' && <ScrollAreaScrollbar orientation="horizontal" />}
      {orientations === 'both' && <Corner />}
    </RootProvider>
  )
}

ScrollArea.displayName = 'ScrollArea'
