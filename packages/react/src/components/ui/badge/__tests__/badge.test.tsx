// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react'
import type { ReactNode } from 'react'
import { afterEach, describe, expect, it } from 'vitest'

import { Badge, BadgeContent, BadgeRoot } from '../index.ts'

afterEach(cleanup)

const getRoot = (container: HTMLElement) => container.querySelector<HTMLElement>('[data-badge-root]')
const getContent = (container: HTMLElement) => container.querySelector<HTMLElement>('[data-badge-content]')
const classTokens = (element: HTMLElement) => element.className.split(/\s+/).filter(Boolean)

const expectTokens = (element: HTMLElement, expected: string[], absent: string[] = []) => {
  const tokens = classTokens(element)
  for (const token of expected) expect(tokens).toContain(token)
  for (const token of absent) expect(tokens).not.toContain(token)
}

describe('Badge：独立徽章本体', () => {
  it('缺省 top-end 绝对定位：role=status、data-badge-visible 存在、非 dot 最小尺寸', () => {
    const { container } = render(<Badge>New</Badge>)
    const content = getContent(container)!

    expect(getRoot(container)).toBeNull()
    expect(content.textContent).toBe('New')
    expect(content.getAttribute('role')).toBe('status')
    expect(content.getAttribute('data-badge-visible')).toBe('')
    expect(content.getAttribute('data-visible')).toBeNull()
    expect(content.hasAttribute('data-badge-root')).toBe(false)
    expect(content.className).not.toContain('--badge-offset')
    expect(content.className).not.toContain('translate-x-1/2')
    expect(content.className).not.toContain('translate-y-1/2')
    expectTokens(
      content,
      [
        'absolute',
        'inset-e-0',
        'top-0',
        'translate-x-1/6',
        '-translate-y-1/6',
        'rtl:-translate-x-1/6',
        'min-h-5',
        'min-w-5',
        'px-1',
        'leading-none',
        'transition-[scale,opacity,translate]',
        'data-badge-visible:scale-100',
        'data-badge-visible:opacity-100',
        'not-data-badge-visible:pointer-events-none',
      ],
      ['pointer-events-none', 'z-1', 'transition-all'],
    )
  })

  it('四角 placement：inset 与 translate 成对，RTL 镜像符号随之切换', () => {
    const cases = [
      {
        placement: 'top-start' as const,
        expected: ['inset-s-0', 'top-0', '-translate-x-1/6', '-translate-y-1/6', 'rtl:translate-x-1/6'],
        absent: ['inset-e-0', 'bottom-0', 'rtl:-translate-x-1/6'],
      },
      {
        placement: 'top-end' as const,
        expected: ['inset-e-0', 'top-0', 'translate-x-1/6', '-translate-y-1/6', 'rtl:-translate-x-1/6'],
        absent: ['inset-s-0', 'bottom-0', 'rtl:translate-x-1/6'],
      },
      {
        placement: 'bottom-start' as const,
        expected: ['inset-s-0', 'bottom-0', '-translate-x-1/6', 'translate-y-1/6', 'rtl:translate-x-1/6'],
        absent: ['inset-e-0', 'top-0', 'rtl:-translate-x-1/6'],
      },
      {
        placement: 'bottom-end' as const,
        expected: ['inset-e-0', 'bottom-0', 'translate-x-1/6', 'translate-y-1/6', 'rtl:-translate-x-1/6'],
        absent: ['inset-s-0', 'top-0', 'rtl:translate-x-1/6'],
      },
    ]

    for (const { placement, expected, absent } of cases) {
      const { container, unmount } = render(<Badge placement={placement}>5</Badge>)
      expectTokens(getContent(container)!, expected, absent)
      unmount()
    }
  })

  it('空内容自动圆点：null / false / 空串 / 空白 / 空数组 / 嵌套空', () => {
    const cases: ReactNode[] = [null, false, '', '   ', [], [null, false, []]]

    for (const children of cases) {
      const { container, unmount } = render(<Badge>{children}</Badge>)
      const content = getContent(container)!

      expect(content.textContent).toBe('')
      expect(content.getAttribute('role')).toBeNull()
      expectTokens(
        content,
        ['size-3', 'p-0', 'translate-0', 'rtl:translate-0'],
        ['px-1', 'min-h-5', 'leading-none', 'translate-x-1/6'],
      )
      unmount()
    }

    const { container } = render(<Badge />)
    expect(getContent(container)?.textContent).toBe('')
    expectTokens(getContent(container)!, ['size-3', 'p-0'])
  })

  it('非空内容不算空：0 / 非空数组 / 带空白文本，按内容渲染', () => {
    const { container, rerender } = render(<Badge>{0}</Badge>)
    let content = getContent(container)!
    expect(content.textContent).toBe('0')
    expect(content.getAttribute('role')).toBe('status')
    expectTokens(content, ['min-h-5', 'px-1'], ['size-3'])

    rerender(<Badge>{[null, '5', false]}</Badge>)
    content = getContent(container)!
    expect(content.textContent).toBe('5')
    expectTokens(content, ['min-h-5'], ['size-3'])

    rerender(<Badge>{' 5 '}</Badge>)
    content = getContent(container)!
    expect(content.textContent).toBe(' 5 ')
    expectTokens(content, ['min-h-5'], ['size-3'])
  })

  it('dot 强制圆点：隐藏文本；无 aria-label 不占 status，带 aria-label 才占；hidden 仍不占', () => {
    const { container, rerender } = render(
      <Badge dot intent="danger">
        5
      </Badge>,
    )
    let content = getContent(container)!

    expect(content.textContent).toBe('')
    expect(content.getAttribute('role')).toBeNull()
    expectTokens(content, ['size-3', 'p-0', 'translate-0', 'rtl:translate-0'], ['px-1', 'min-h-5', 'leading-none'])

    rerender(
      <Badge dot aria-label="未读消息">
        5
      </Badge>,
    )
    content = getContent(container)!
    expect(content.getAttribute('role')).toBe('status')
    expect(content.getAttribute('aria-label')).toBe('未读消息')
    expect(content.textContent).toBe('')

    rerender(<Badge dot aria-label="未读消息" visible={false} />)
    content = getContent(container)!
    expect(content.getAttribute('role')).toBeNull()
    expect(content.getAttribute('aria-hidden')).toBe('true')
    expect(content.hasAttribute('data-badge-visible')).toBe(false)
  })

  it('size 轴：非 dot 最小尺寸与字号，dot 按 size 切圆点尺寸（无 padding）', () => {
    const cases = [
      { size: 'sm' as const, text: 'text-tiny', nonDot: ['min-h-4', 'min-w-4'], dot: ['size-2.5'] },
      { size: 'md' as const, text: 'text-xs', nonDot: ['min-h-5', 'min-w-5'], dot: ['size-3'] },
      { size: 'lg' as const, text: 'text-sm', nonDot: ['min-h-6', 'min-w-6'], dot: ['size-3.5'] },
    ]

    for (const { size, text, nonDot, dot } of cases) {
      const { container, rerender } = render(<Badge size={size}>5</Badge>)
      expectTokens(getContent(container)!, [text, ...nonDot], ['size-2.5', 'size-3', 'size-3.5'])

      rerender(
        <Badge dot size={size}>
          5
        </Badge>,
      )
      expectTokens(getContent(container)!, [text, ...dot], [...nonDot, 'px-1', 'leading-none'])
    }
  })

  it('role 规则：图标/文本非 dot 为 status，显式 role 覆盖；aria-label 透传', () => {
    const { container, rerender } = render(
      <Badge>
        <span data-testid="icon" aria-hidden="true" />
      </Badge>,
    )
    let content = getContent(container)!
    expect(content.getAttribute('role')).toBe('status')
    expect(content.contains(screen.getByTestId('icon'))).toBe(true)
    expectTokens(content, ['min-h-5', 'px-1'], ['size-3'])

    rerender(
      <Badge role="img" aria-label="5 条未读">
        5
      </Badge>,
    )
    content = getContent(container)!
    expect(content.getAttribute('role')).toBe('img')
    expect(content.getAttribute('aria-label')).toBe('5 条未读')
  })

  it('visible=false：仅视觉隐藏——不落 data-badge-visible、aria-hidden=true、无 role，内容保留', () => {
    const { container, rerender } = render(
      <Badge visible={false} aria-label="5 条未读">
        5
      </Badge>,
    )
    let content = getContent(container)!

    expect(content.textContent).toBe('5')
    expect(content.hasAttribute('data-badge-visible')).toBe(false)
    expect(content.getAttribute('aria-hidden')).toBe('true')
    expect(content.getAttribute('role')).toBeNull()
    expectTokens(
      content,
      ['not-data-badge-visible:pointer-events-none', 'transition-[scale,opacity,translate]'],
      ['pointer-events-none'],
    )

    rerender(
      <Badge visible aria-label="5 条未读">
        5
      </Badge>,
    )
    content = getContent(container)!
    expect(content.getAttribute('data-badge-visible')).toBe('')
    expect(content.getAttribute('aria-hidden')).toBeNull()
    expect(content.getAttribute('role')).toBe('status')
    expect(content.textContent).toBe('5')
  })

  it('独立 Badge 的 DOM / aria / className / style 落在徽章本体', () => {
    const { container } = render(
      <Badge
        role="img"
        aria-label="5 条未读"
        aria-live="polite"
        data-testid="badge"
        className="custom-badge"
        style={{ opacity: 0.5 }}>
        5
      </Badge>,
    )
    const content = getContent(container)!

    expect(content).toBe(screen.getByTestId('badge'))
    expect(content.getAttribute('role')).toBe('img')
    expect(content.getAttribute('aria-label')).toBe('5 条未读')
    expect(content.getAttribute('aria-live')).toBe('polite')
    expect(content.getAttribute('data-badge-content')).toBe('')
    expectTokens(content, ['custom-badge'])
    expect(content.style.opacity).toBe('0.5')
  })
})

describe('Badge.Root：锚点包裹与语境', () => {
  it('Root 提供 relative 包裹并下发语境：placement / variant / intent / size', () => {
    const { container } = render(
      <Badge.Root placement="bottom-start" variant="outline" intent="success" size="sm">
        <div data-testid="target" />
        <Badge>5</Badge>
      </Badge.Root>,
    )
    const root = getRoot(container)!
    const content = getContent(container)!
    const target = screen.getByTestId('target')

    expectTokens(root, ['relative', 'isolate', 'inline-flex', 'h-fit', 'w-fit', 'shrink-0'], ['pointer-events-none'])
    expect(root.contains(target)).toBe(true)
    expect(root.contains(content)).toBe(true)
    expect(root.hasAttribute('role')).toBe(false)
    expect(root.className).not.toContain('--badge-offset')

    expect(content.textContent).toBe('5')
    expect(content.getAttribute('role')).toBe('status')
    expectTokens(
      content,
      [
        'absolute',
        'inset-s-0',
        'bottom-0',
        '-translate-x-1/6',
        'translate-y-1/6',
        'rtl:translate-x-1/6',
        'border',
        'border-success-seam',
        'bg-success-canvas',
        'text-success-ink-dim',
        'text-tiny',
        'min-h-4',
        'min-w-4',
      ],
      ['inset-e-0', 'top-0', 'rtl:-translate-x-1/6'],
    )
  })

  it('显式 Badge.Content 承接 Root 语境；空 Content / 空 Badge 自动圆点', () => {
    const { container, rerender } = render(
      <Badge.Root placement="bottom-end" intent="danger">
        <div data-testid="target" />
        <Badge.Content>5</Badge.Content>
      </Badge.Root>,
    )
    let content = getContent(container)!
    expect(content.textContent).toBe('5')
    expect(content.getAttribute('role')).toBe('status')
    expectTokens(
      content,
      ['inset-e-0', 'bottom-0', 'translate-x-1/6', 'translate-y-1/6', 'rtl:-translate-x-1/6', 'bg-danger'],
      ['inset-s-0', 'top-0'],
    )

    rerender(
      <Badge.Root>
        <div data-testid="target" />
        <Badge.Content />
      </Badge.Root>,
    )
    content = getContent(container)!
    expect(content.textContent).toBe('')
    expect(content.getAttribute('role')).toBeNull()
    expectTokens(content, ['size-3', 'p-0', 'translate-0', 'rtl:translate-0'])

    rerender(
      <Badge.Root intent="info">
        <div data-testid="target" />
        <Badge />
      </Badge.Root>,
    )
    content = getContent(container)!
    expect(content.textContent).toBe('')
    expect(content.getAttribute('role')).toBeNull()
    expectTokens(content, ['size-3', 'p-0'])
  })

  it('内容显式覆盖 Root 语境：placement / intent / dot 可局部改', () => {
    const { container, rerender } = render(
      <Badge.Root placement="bottom-start" intent="success">
        <div data-testid="target" />
        <Badge placement="top-end" intent="danger">
          9+
        </Badge>
      </Badge.Root>,
    )
    let content = getContent(container)!
    expect(content.textContent).toBe('9+')
    expectTokens(
      content,
      ['inset-e-0', 'top-0', 'translate-x-1/6', '-translate-y-1/6', 'rtl:-translate-x-1/6', 'bg-danger'],
      ['inset-s-0', 'bottom-0', 'bg-success'],
    )

    rerender(
      <Badge.Root dot intent="success">
        <div data-testid="target" />
        <Badge dot={false}>5</Badge>
      </Badge.Root>,
    )
    content = getContent(container)!
    expect(content.textContent).toBe('5')
    expect(content.getAttribute('role')).toBe('status')
    expectTokens(content, ['min-h-5', 'px-1', 'leading-none'], ['size-3', 'p-0', 'translate-0'])

    rerender(
      <Badge.Root dot>
        <div data-testid="target" />
        <Badge>5</Badge>
      </Badge.Root>,
    )
    content = getContent(container)!
    expect(content.textContent).toBe('')
    expect(content.getAttribute('role')).toBeNull()
    expectTokens(content, ['size-3', 'p-0', 'translate-0'], ['px-1', 'leading-none'])
  })

  it('Root 不自动补徽章：仅有目标时无 content、无 role=status', () => {
    const { container } = render(
      <Badge.Root>
        <div data-testid="target" />
      </Badge.Root>,
    )

    expect(getRoot(container)).not.toBeNull()
    expect(getContent(container)).toBeNull()
    expect(screen.queryByRole('status')).toBeNull()
    expect(screen.getByTestId('target')).toBeTruthy()
  })

  it('DOM 归属与通道：Root 的 className/style 与 classNames/styles.root 落包裹层，内容通道与局部合并落徽章', () => {
    const { container } = render(
      <Badge.Root
        data-testid="root"
        className="root-extra"
        style={{ marginTop: 4 }}
        classNames={{ root: 'custom-root', content: 'custom-content' }}
        styles={{ root: { opacity: 0.5 }, content: { color: 'red' } }}>
        <div data-testid="target" />
        <Badge
          data-testid="badge"
          className="badge-extra"
          style={{ fontWeight: 700 }}
          aria-label="5 条未读"
          aria-live="polite">
          5
        </Badge>
      </Badge.Root>,
    )
    const root = getRoot(container)!
    const content = getContent(container)!

    expect(root).toBe(screen.getByTestId('root'))
    expectTokens(root, ['root-extra', 'custom-root'], ['badge-extra', 'custom-content'])
    expect(root.style.marginTop).toBe('4px')
    expect(root.style.opacity).toBe('0.5')
    expect(root.hasAttribute('aria-label')).toBe(false)

    expect(content).toBe(screen.getByTestId('badge'))
    expectTokens(content, ['custom-content', 'badge-extra'], ['root-extra', 'custom-root'])
    expect(content.style.color).toBe('red')
    expect(content.style.fontWeight).toBe('700')
    expect(content.getAttribute('aria-label')).toBe('5 条未读')
    expect(content.getAttribute('aria-live')).toBe('polite')
    expect(content.getAttribute('role')).toBe('status')
  })
})

describe('Badge 公共面', () => {
  it('Badge === Badge.Content === BadgeContent，Root 为 BadgeRoot', () => {
    expect(Badge.Content).toBe(Badge)
    expect(BadgeContent).toBe(Badge)
    expect(Badge.Root).toBe(BadgeRoot)
    expect(Badge.displayName).toBe('Badge')
    expect(Badge.Root.displayName).toBe('BadgeRoot')
  })
})
