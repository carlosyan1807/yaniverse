'use client'

import type { ComponentProps } from 'react'
import { useCallback, useEffect, useMemo, useState } from 'react'

type HeaderPointerHandler = ComponentProps<'th'>['onPointerDown']

/** 默认视为后代自行处理交互的元素（应用层可通过 ignoreSelectors 完全替换） */
const DEFAULT_IGNORE_SELECTORS = 'button, a, [role="button"], [role="separator"], input, select, textarea'

/** undefined / 空白 → 默认；false → 不排除任何后代；字符串 → 完全替换默认 */
function resolveIgnoreSelector(ignoreSelectors?: string | false): string | null {
  if (ignoreSelectors === false) return null
  return ignoreSelectors?.trim() || DEFAULT_IGNORE_SELECTORS
}

/** 命中后代的 ignore selector 时，ColumnHeader 不介入该次交互 */
function matchesIgnoreTarget(target: EventTarget | null, selector: string | null): boolean {
  if (!(target instanceof Element) || selector === null) return false

  try {
    return target.closest(selector) !== null
  } catch {
    // 应用层 selector 非法时不打崩整头交互，退回默认列表
    return target.closest(DEFAULT_IGNORE_SELECTORS) !== null
  }
}

export interface UseTableColumnHeaderInteractionOptions {
  /** 是否存在 Header 级动作；false 时保留事件，只关闭 pressed 与 pointer 光标语义 */
  actionable: boolean
  /** 是否需要 hover 背景；缺省跟随 actionable。Reveal-only 可 true 但不 pointer */
  hoverable?: boolean | undefined
  /**
   * 后代自行处理交互的 selector；命中后 ColumnHeader 不点亮/按压/整头点击/拖拽。
   * 字符串完全替换默认；`false` 表示不排除任何后代；空串/空白回退默认。
   */
  ignoreSelectors?: string | false | undefined
  /** 外部 pointer 处理器（原样组合，先于内部动作执行） */
  onPointerDown?: HeaderPointerHandler
  onPointerUp?: HeaderPointerHandler
  onPointerCancel?: HeaderPointerHandler
  onPointerOver?: HeaderPointerHandler
  onPointerOut?: HeaderPointerHandler
  /** 列拖拽 pointerdown；命中子 trigger 或外部 preventDefault 时跳过 */
  onDragPointerDown?: HeaderPointerHandler
}

interface TableColumnHeaderInteractionHandlers {
  onPointerDown: HeaderPointerHandler
  onPointerUp: HeaderPointerHandler
  onPointerCancel: HeaderPointerHandler
  onPointerOver: HeaderPointerHandler
  onPointerOut: HeaderPointerHandler
}

export interface UseTableColumnHeaderInteractionReturn {
  hovered: boolean
  pressed: boolean
  handlers: TableColumnHeaderInteractionHandlers
  isIgnoredTarget: (target: EventTarget | null) => boolean
}

/**
 * 列头 hover/pressed 状态与 pointer 事件组合。
 *
 * 这是 ui/table 的通用交互原语：不依赖 tanstack / dnd-kit。列拖拽只通过
 * `onDragPointerDown` 回调接入，排序、菜单等 Header 级动作由消费方在
 * click/keydown 上自行处理。
 *
 * 外部处理器始终先收到事件；命中 ignore selector 时只跳过内部拖拽/整头按压，
 * 不吞外部事件。hover/pressed 用 JS 状态而非 `:hover` 祖先传播，避免后代
 * 控件悬停点亮整 th。
 */
export function useTableColumnHeaderInteraction({
  actionable,
  hoverable = actionable,
  ignoreSelectors,
  onPointerDown,
  onPointerUp,
  onPointerCancel,
  onPointerOver,
  onPointerOut,
  onDragPointerDown,
}: UseTableColumnHeaderInteractionOptions): UseTableColumnHeaderInteractionReturn {
  const [hovered, setHovered] = useState(false)
  const [pressed, setPressed] = useState(false)
  const ignoreSelector = useMemo(() => resolveIgnoreSelector(ignoreSelectors), [ignoreSelectors])
  const isIgnoredTarget = useCallback(
    (target: EventTarget | null) => matchesIgnoreTarget(target, ignoreSelector),
    [ignoreSelector],
  )

  useEffect(() => {
    if (!hoverable) setHovered(false)
    if (!actionable) setPressed(false)
  }, [actionable, hoverable])

  const handlers: TableColumnHeaderInteractionHandlers = {
    onPointerDown: (event) => {
      onPointerDown?.(event)
      if (event.defaultPrevented || isIgnoredTarget(event.target)) return
      onDragPointerDown?.(event)
      if (actionable && !event.defaultPrevented) setPressed(true)
    },
    onPointerUp: (event) => {
      onPointerUp?.(event)
      setPressed(false)
    },
    onPointerCancel: (event) => {
      onPointerCancel?.(event)
      setHovered(false)
      setPressed(false)
    },
    onPointerOver: (event) => {
      onPointerOver?.(event)
      if (!hoverable) return
      setHovered(!isIgnoredTarget(event.target))
    },
    onPointerOut: (event) => {
      onPointerOut?.(event)
      if (event.currentTarget.contains(event.relatedTarget as Node)) return
      setHovered(false)
      setPressed(false)
    },
  }

  return { hovered, pressed, handlers, isIgnoredTarget }
}
