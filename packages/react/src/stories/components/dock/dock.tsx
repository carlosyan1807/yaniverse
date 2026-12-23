import type { PropsWithChildren, MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from 'react'
import { useCallback, useEffect, useId, useRef, useState } from 'react'

import { dataAttr, IconButton, IconChevronDown, IconSettings } from '@yaniverse/react/components'

import { useLatest, useTimeout, useViewportState } from '#/hooks/index.ts'

const STORAGE_KEY = 'story-dock:ui-state'
const DRAG_THRESHOLD = 5
const VIEWPORT_MARGIN = 8
const RESET_FALLBACK_MS = 250
const SUPPRESS_CLICK_FALLBACK_MS = 50

interface DockUiState {
  x: number
  y: number
  collapsed: boolean
}

interface DockBounds {
  baseLeft: number
  baseTop: number
  width: number
  height: number
}

interface DockViewport {
  width: number
  height: number
}

interface DragSession extends DockBounds {
  pointerId: number
  startX: number
  startY: number
  originX: number
  originY: number
  moved: boolean
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function loadUiState(): DockUiState {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return { x: 0, y: 0, collapsed: false }

    const parsed: unknown = JSON.parse(raw)
    if (!isRecord(parsed)) return { x: 0, y: 0, collapsed: false }

    const { x, y, collapsed } = parsed
    return {
      x: typeof x === 'number' && Number.isFinite(x) ? x : 0,
      y: typeof y === 'number' && Number.isFinite(y) ? y : 0,
      collapsed: typeof collapsed === 'boolean' ? collapsed : false,
    }
  } catch {
    return { x: 0, y: 0, collapsed: false }
  }
}

function clampDockPosition(x: number, y: number, bounds: DockBounds, viewport: DockViewport) {
  const maxLeft = Math.max(VIEWPORT_MARGIN, viewport.width - bounds.width - VIEWPORT_MARGIN)
  const maxTop = Math.max(VIEWPORT_MARGIN, viewport.height - bounds.height - VIEWPORT_MARGIN)
  const left = Math.min(Math.max(bounds.baseLeft + x, VIEWPORT_MARGIN), maxLeft)
  const top = Math.min(Math.max(bounds.baseTop + y, VIEWPORT_MARGIN), maxTop)

  return { x: left - bounds.baseLeft, y: top - bounds.baseTop }
}

export function StoryDock({ children }: PropsWithChildren) {
  const [ui, setUi] = useState<DockUiState>(loadUiState)
  const [dragging, setDragging] = useState(false)
  const [resetting, setResetting] = useState(false)
  const contentId = useId()
  const dockRef = useRef<HTMLDivElement>(null)
  const dragCleanupRef = useRef<(() => void) | null>(null)
  const suppressClickRef = useRef(false)
  const resetTimeout = useTimeout(() => setResetting(false), {
    timeout: RESET_FALLBACK_MS,
    manual: true,
  })
  const suppressClickTimeout = useTimeout(
    () => {
      suppressClickRef.current = false
    },
    { timeout: SUPPRESS_CLICK_FALLBACK_MS, manual: true },
  )
  const viewport = useViewportState({ channels: ['resize', 'orientation'] })
  const viewportRef = useLatest(viewport)

  const clampToViewport = useCallback(() => {
    const element = dockRef.current
    if (!element) return

    setUi((prev) => {
      const currentViewport = viewportRef.current
      if (!currentViewport) return prev

      const rect = element.getBoundingClientRect()
      const next = clampDockPosition(
        prev.x,
        prev.y,
        {
          baseLeft: rect.left - prev.x,
          baseTop: rect.top - prev.y,
          width: rect.width,
          height: rect.height,
        },
        currentViewport,
      )

      if (next.x === prev.x && next.y === prev.y) return prev
      return { ...prev, ...next }
    })
  }, [])

  useEffect(() => {
    if (!viewport || dragging || resetting) return

    clampToViewport()

    const element = dockRef.current
    const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(clampToViewport)
    if (observer && element) observer.observe(element)

    return () => {
      observer?.disconnect()
    }
  }, [clampToViewport, dragging, resetting, viewport])

  useEffect(() => {
    if (dragging) return
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(ui))
    } catch {}
  }, [dragging, ui])

  useEffect(
    () => () => {
      dragCleanupRef.current?.()
    },
    [],
  )

  const startResetting = () => {
    setResetting(true)
    resetTimeout.start()
  }

  const finishResetting = () => {
    resetTimeout.stop()
    setResetting(false)
  }

  const suppressNextClick = () => {
    suppressClickRef.current = true
    suppressClickTimeout.start()
  }

  const handleDragStart = (event: ReactPointerEvent<HTMLFieldSetElement>) => {
    if (event.button !== 0 || !event.isPrimary) return

    const dock = dockRef.current
    if (!dock) return
    if (resetting || dock.hasAttribute('data-resetting')) return

    dragCleanupRef.current?.()
    suppressClickRef.current = false
    suppressClickTimeout.stop()

    const rect = dock.getBoundingClientRect()
    const handle = event.currentTarget
    const session: DragSession = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: ui.x,
      originY: ui.y,
      baseLeft: rect.left - ui.x,
      baseTop: rect.top - ui.y,
      width: rect.width,
      height: rect.height,
      moved: false,
    }

    const cleanup = (suppressClick = session.moved) => {
      if (dragCleanupRef.current === cleanup) dragCleanupRef.current = null
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerup', handleUp)
      window.removeEventListener('pointercancel', handleCancel)
      if (handle.hasPointerCapture(session.pointerId)) {
        handle.releasePointerCapture(session.pointerId)
      }
      setDragging(false)
      if (suppressClick) suppressNextClick()
    }

    const handleMove = (moveEvent: PointerEvent) => {
      if (moveEvent.pointerId !== session.pointerId) return

      const dx = moveEvent.clientX - session.startX
      const dy = moveEvent.clientY - session.startY
      if (!session.moved) {
        if (Math.hypot(dx, dy) < DRAG_THRESHOLD) return
        session.moved = true
        setDragging(true)
        try {
          handle.setPointerCapture(session.pointerId)
        } catch {}
      }

      const currentViewport = viewportRef.current
      if (!currentViewport) return
      const next = clampDockPosition(session.originX + dx, session.originY + dy, session, currentViewport)
      setUi((prev) => ({ ...prev, x: next.x, y: next.y }))
    }

    const handleUp = (upEvent: PointerEvent) => {
      if (upEvent.pointerId !== session.pointerId) return
      cleanup(session.moved)
    }

    const handleCancel = (cancelEvent: PointerEvent) => {
      if (cancelEvent.pointerId !== session.pointerId) return
      cleanup(true)
    }

    dragCleanupRef.current = () => cleanup()
    window.addEventListener('pointermove', handleMove)
    window.addEventListener('pointerup', handleUp)
    window.addEventListener('pointercancel', handleCancel)
  }

  const handleDragClickCapture = (event: ReactMouseEvent<HTMLFieldSetElement>) => {
    if (!suppressClickRef.current) return

    event.preventDefault()
    event.stopPropagation()
    suppressClickRef.current = false
    suppressClickTimeout.stop()
  }

  return (
    <div
      ref={dockRef}
      data-resetting={dataAttr(resetting)}
      data-dragging={dataAttr(dragging)}
      style={{ transform: `translate3d(${ui.x}px, ${ui.y}px, 0)` }}
      onTransitionEnd={(event) => {
        if (event.target === event.currentTarget && event.propertyName === 'transform') {
          finishResetting()
        }
      }}
      onTransitionCancel={(event) => {
        if (event.target === event.currentTarget && event.propertyName === 'transform') {
          finishResetting()
        }
      }}
      className="fixed inset-x-0 bottom-4 z-fixed mx-auto w-fit data-resetting:transition-transform">
      <div
        className="relative flex h-fit w-fit items-start overflow-hidden rounded-lg border border-seam bg-surface shadow-md select-none"
        data-expanded={dataAttr(!ui.collapsed)}>
        <div
          id={contentId}
          className="grid grid-cols-[1fr] grid-rows-[1fr] opacity-100 transition-[grid-template-columns,grid-template-rows,opacity] inert:grid-cols-[0fr] inert:grid-rows-[0fr] inert:opacity-0"
          inert={ui.collapsed}>
          <div className="min-h-0 min-w-0 overflow-hidden">
            <section aria-label="演示控件" className="flex w-max items-center gap-2 p-2">
              {children}
            </section>
          </div>
        </div>
        <fieldset
          aria-label="控制栏手柄"
          className="m-0 flex min-w-0 shrink-0 cursor-grab touch-none items-start self-stretch border-0 bg-ui p-1 in-data-dragging:cursor-grabbing"
          onClickCapture={handleDragClickCapture}
          onDoubleClick={() => {
            if (ui.x === 0 && ui.y === 0) return
            // if (event.target instanceof Element && event.target.closest('button')) return
            startResetting()
            setUi((prev) => ({ ...prev, x: 0, y: 0 }))
          }}
          onLostPointerCapture={() => dragCleanupRef.current?.()}
          onPointerDown={handleDragStart}>
          <IconButton
            aria-controls={contentId}
            aria-expanded={!ui.collapsed}
            aria-label={ui.collapsed ? '展开演示控件' : '收起演示控件'}
            className="relative shrink-0 cursor-pointer in-data-dragging:cursor-grabbing"
            size="xs"
            type="button"
            variant="text"
            onClick={(event) => {
              if (!ui.collapsed && dockRef.current?.contains(document.activeElement)) {
                event.currentTarget.focus({ preventScroll: true })
              }
              setUi((prev) => ({ ...prev, collapsed: !prev.collapsed }))
            }}>
            <IconSettings
              aria-hidden="true"
              className="scale-100 opacity-100 transition-[opacity,scale] in-data-expanded:scale-0 in-data-expanded:opacity-0"
            />
            <IconChevronDown
              aria-hidden="true"
              className="absolute scale-0 opacity-0 transition-[opacity,scale] in-data-expanded:scale-100 in-data-expanded:opacity-100"
            />
          </IconButton>
        </fieldset>
      </div>
    </div>
  )
}
