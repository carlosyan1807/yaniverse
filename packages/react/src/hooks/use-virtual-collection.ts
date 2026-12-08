import type { ReactVirtualizer, ReactVirtualizerOptions } from '@tanstack/react-virtual'
import { useVirtualizer } from '@tanstack/react-virtual'
import { useCallback } from 'react'

/** zag `scrollToIndexFn` 兼容签名的最小结构面（只消费 index） */
export interface ScrollToIndexDetails {
  index: number
}

/** `Pick` 键转可选（virtual-core 未 re-export 该工具，等价实现对齐 react 适配默认项签名） */
type PartialKeys<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>

/** hook options：react 适配签名（scrollToFn / observeElementRect / observeElementOffset 由适配层供默认） */
export type UseVirtualCollectionOptions<TScrollElement extends Element, TItemElement extends Element> = PartialKeys<
  ReactVirtualizerOptions<TScrollElement, TItemElement>,
  'observeElementRect' | 'observeElementOffset' | 'scrollToFn'
>

export interface UseVirtualCollectionReturn<TScrollElement extends Element, TItemElement extends Element> {
  /** zag 系组件 Root 的 `scrollToIndexFn` 通道直连（select / combobox / listbox 等同构接线） */
  scrollToIndexFn: (details: ScrollToIndexDetails) => void
  virtualizer: ReactVirtualizer<TScrollElement, TItemElement>
}

/**
 * tanstack-virtual 的 zag 接线封装：为带 `scrollToIndexFn` 通道的组件提供虚拟滚动。
 *
 * 滚动容器由消费侧持有（`getScrollElement` 传 ref getter），行渲染走
 * `virtualizer.getVirtualItems()`；zag 高亮/键盘导航变化时回调 `scrollToIndexFn`
 * 跟随滚动。签名适配（zag `ScrollToIndexDetails` → tanstack `scrollToIndex`）收敛于
 * 此单点。纯数据与函数返回、无 JSX——vue 同构平移时核心语义不变
 * （tanstack virtual-core 框架无关）。
 */
export function useVirtualCollection<TScrollElement extends Element = Element, TItemElement extends Element = Element>(
  options: UseVirtualCollectionOptions<TScrollElement, TItemElement>,
): UseVirtualCollectionReturn<TScrollElement, TItemElement> {
  const virtualizer = useVirtualizer(options)
  const scrollToIndexFn = useCallback(
    (details: ScrollToIndexDetails) => {
      virtualizer.scrollToIndex(details.index, { align: 'auto' })
    },
    [virtualizer],
  )
  return { scrollToIndexFn, virtualizer }
}
