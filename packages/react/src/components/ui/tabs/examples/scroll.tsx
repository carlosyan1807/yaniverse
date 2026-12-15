import type { ComponentProps, ReactNode } from 'react'
import { useEffect, useRef, useState } from 'react'

import { IconChevronLeft, IconChevronRight, ScrollArea, Tabs, useScrollAreaContext } from '@yaniverse/react/components'

const scrollItems = Array.from({ length: 10 }, (_, i) => ({
  value: `tab${i + 1}`,
  label: `Item ${i + 1}`,
  content: `Panel content ${i + 1}`,
}))

type ScrollNavDirection = 'prev' | 'next'

function ScrollNavButton({
  direction,
  onScroll,
}: {
  direction: ScrollNavDirection
  onScroll: (d: ScrollNavDirection) => void
}) {
  const api = useScrollAreaContext()
  const Icon = direction === 'prev' ? IconChevronLeft : IconChevronRight

  return (
    <button
      type="button"
      aria-label={direction === 'prev' ? 'Previous' : 'Next'}
      disabled={direction === 'prev' ? api.isAtLeft : api.isAtRight}
      onClick={() => onScroll(direction)}
      className={`absolute top-1/2 z-1 flex size-6 -translate-y-1/2 items-center justify-center rounded-sm text-ink-dim transition-opacity hover:bg-ui-hover hover:text-ink disabled:pointer-events-none disabled:opacity-0 ${direction === 'prev' ? 'inset-s-0' : 'inset-e-0'}`}>
      <Icon />
    </button>
  )
}

function ScrollableTabsList({
  orientation,
  selectedValue,
  children,
}: {
  orientation: 'horizontal' | 'vertical'
  selectedValue: string
  children: ReactNode
}) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const horizontal = orientation === 'horizontal'

  const scrollStep = (direction: ScrollNavDirection) => {
    const viewport = viewportRef.current
    if (!viewport) return
    const rtl = getComputedStyle(viewport).direction === 'rtl'
    const step = (horizontal ? viewport.clientWidth : viewport.clientHeight) * 0.8
    const delta = (direction === 'next' ? 1 : -1) * step * (horizontal && rtl ? -1 : 1)
    viewport.scrollBy(horizontal ? { left: delta, behavior: 'smooth' } : { top: delta, behavior: 'smooth' })
  }

  useEffect(() => {
    viewportRef.current
      ?.querySelector(`[data-value="${selectedValue}"]`)
      ?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' })
  }, [selectedValue])

  return (
    <ScrollArea.Root shadow autoHide thickness="sm" className={horizontal ? '' : 'h-full'}>
      <ScrollArea.Viewport ref={viewportRef}>
        <ScrollArea.Content>{children}</ScrollArea.Content>
      </ScrollArea.Viewport>
      {horizontal ? (
        <>
          <ScrollNavButton direction="prev" onScroll={scrollStep} />
          <ScrollNavButton direction="next" onScroll={scrollStep} />
        </>
      ) : null}
      <ScrollArea.Scrollbar orientation={orientation} />
    </ScrollArea.Root>
  )
}

export default function Example(props: ComponentProps<typeof Tabs>) {
  const [value, setValue] = useState('tab1')

  return (
    <Tabs className="w-80" {...props} value={value} onValueChange={(details) => setValue(details.value)}>
      <ScrollableTabsList orientation={props.orientation ?? 'horizontal'} selectedValue={value}>
        <Tabs.List>
          {scrollItems.map((item) => (
            <Tabs.Trigger key={item.value} value={item.value}>
              {item.label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
      </ScrollableTabsList>
      {scrollItems.map((item) => (
        <Tabs.Content key={item.value} value={item.value} className="p-3">
          {item.content}
        </Tabs.Content>
      ))}
    </Tabs>
  )
}
