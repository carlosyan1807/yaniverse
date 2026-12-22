// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { Fragment } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { Avatar } from '../../avatar/index.ts'
import { AvatarGroup } from '../index.ts'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe('avatar group children', () => {
  it('数组展开、纯文本丢弃，Fragment 按单个项目计数', () => {
    render(
      <AvatarGroup max={1}>
        plain text
        <Fragment key="fragment">
          <span data-testid="frag-a" />
          <span data-testid="frag-b" />
        </Fragment>
        <span data-testid="second" />
      </AvatarGroup>,
    )

    expect(screen.queryByText('plain text')).toBeNull()
    expect(screen.getByTestId('frag-a')).not.toBeNull()
    expect(screen.getByTestId('frag-b')).not.toBeNull()
    expect(screen.queryByTestId('second')).toBeNull()
    expect(screen.getByText('+1')).not.toBeNull()
  })

  it('多个显式 Count 只保留第一个并移到末尾', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined)
    const { container } = render(
      <AvatarGroup>
        <Avatar data-testid="avatar-a" fallback="A" />
        <AvatarGroup.Count data-testid="count-a">+1</AvatarGroup.Count>
        <Avatar data-testid="avatar-b" fallback="B" />
        <AvatarGroup.Count data-testid="count-b">+2</AvatarGroup.Count>
      </AvatarGroup>,
    )

    const root = container.querySelector('[data-avatar-group-root]')!
    expect(root.lastElementChild?.getAttribute('data-avatar-group-count')).not.toBeNull()
    expect(screen.getByText('+1')).not.toBeNull()
    expect(screen.queryByText('+2')).toBeNull()
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('AvatarGroup.Count'))
  })

  it('只提取直接子 Count，嵌套在包装里的不移动', () => {
    const { container } = render(
      <AvatarGroup>
        <Avatar fallback="A" />
        <div data-testid="wrapper">
          <AvatarGroup.Count>inner</AvatarGroup.Count>
        </div>
      </AvatarGroup>,
    )

    const root = container.querySelector('[data-avatar-group-root]')!
    expect(root.lastElementChild?.getAttribute('data-testid')).toBe('wrapper')
    expect(screen.getByText('inner')).not.toBeNull()
  })
})

describe('avatar group max / total', () => {
  it('max 只限制普通项目，自动 Count 不计入 max 名额', () => {
    render(
      <AvatarGroup max={2}>
        <Avatar data-testid="a" fallback="A" />
        <Avatar data-testid="b" fallback="B" />
        <Avatar data-testid="c" fallback="C" />
        <Avatar data-testid="d" fallback="D" />
      </AvatarGroup>,
    )

    expect(screen.getByTestId('a')).not.toBeNull()
    expect(screen.getByTestId('b')).not.toBeNull()
    expect(screen.queryByTestId('c')).toBeNull()
    expect(screen.queryByTestId('d')).toBeNull()
    expect(screen.getByText('+2').getAttribute('data-avatar-group-count')).not.toBeNull()
  })

  it('total 参与 remaining 计算，可独立于实际渲染的 children 数量', () => {
    const { rerender } = render(
      <AvatarGroup max={2} total={10}>
        <Avatar fallback="A" />
        <Avatar fallback="B" />
        <Avatar fallback="C" />
        <Avatar fallback="D" />
      </AvatarGroup>,
    )
    expect(screen.getByText('+8')).not.toBeNull()

    rerender(
      <AvatarGroup total={5}>
        <Avatar fallback="A" />
        <Avatar fallback="B" />
      </AvatarGroup>,
    )
    expect(screen.getByText('+3')).not.toBeNull()
  })

  it('max=0 与负数都归零，隐藏全部普通项目', () => {
    const { rerender } = render(
      <AvatarGroup max={0}>
        <Avatar data-testid="a" fallback="A" />
        <Avatar data-testid="b" fallback="B" />
      </AvatarGroup>,
    )
    expect(screen.queryByTestId('a')).toBeNull()
    expect(screen.queryByTestId('b')).toBeNull()
    expect(screen.getByText('+2')).not.toBeNull()

    rerender(
      <AvatarGroup max={-3}>
        <Avatar data-testid="a" fallback="A" />
        <Avatar data-testid="b" fallback="B" />
      </AvatarGroup>,
    )
    expect(screen.queryByTestId('a')).toBeNull()
    expect(screen.queryByTestId('b')).toBeNull()
    expect(screen.getByText('+2')).not.toBeNull()
  })

  it('显式 Count 不受 max 限制，静态 children 不消费 remaining', () => {
    render(
      <AvatarGroup max={1} total={10}>
        <Avatar data-testid="a" fallback="A" />
        <Avatar data-testid="b" fallback="B" />
        <AvatarGroup.Count>+9</AvatarGroup.Count>
      </AvatarGroup>,
    )

    expect(screen.getByTestId('a')).not.toBeNull()
    expect(screen.queryByTestId('b')).toBeNull()
    expect(screen.getByText('+9')).not.toBeNull()

    cleanup()
    render(
      <AvatarGroup>
        <Avatar fallback="A" />
        <AvatarGroup.Count />
      </AvatarGroup>,
    )
    expect(screen.getByText('+0')).not.toBeNull()
  })
})

describe('avatar group count', () => {
  it('children 优先，缺省显示 +remaining；自动 Count 不渲染成按钮', () => {
    const { rerender } = render(
      <AvatarGroup>
        <AvatarGroup.Count>全部</AvatarGroup.Count>
      </AvatarGroup>,
    )
    expect(screen.getByText('全部')).not.toBeNull()
    expect(screen.queryByText('+0')).toBeNull()

    rerender(
      <AvatarGroup max={1}>
        <Avatar fallback="A" />
        <Avatar fallback="B" />
      </AvatarGroup>,
    )
    const autoCount = screen.getByText('+1')
    expect(autoCount.closest('button')).toBeNull()
  })

  it('函数 children 接收 Root 计算出的 remaining，显式 Count 同样生效', () => {
    render(
      <AvatarGroup max={2} total={7}>
        <Avatar fallback="A" />
        <Avatar fallback="B" />
        <Avatar fallback="C" />
        <AvatarGroup.Count>{(state) => `还有 ${state.remaining} 人`}</AvatarGroup.Count>
      </AvatarGroup>,
    )

    expect(screen.getByText('还有 5 人')).not.toBeNull()
    expect(screen.queryByText('+5')).toBeNull()
  })

  it('显式 null/false 视为用户接管，只有 undefined 才回退默认', () => {
    const { rerender } = render(
      <AvatarGroup max={1}>
        <Avatar fallback="A" />
        <Avatar fallback="B" />
        <AvatarGroup.Count>{null}</AvatarGroup.Count>
      </AvatarGroup>,
    )
    expect(screen.queryByText('+1')).toBeNull()
    expect(screen.queryByText('+0')).toBeNull()

    rerender(
      <AvatarGroup max={1}>
        <Avatar fallback="A" />
        <Avatar fallback="B" />
        <AvatarGroup.Count>{false}</AvatarGroup.Count>
      </AvatarGroup>,
    )
    expect(screen.queryByText('+1')).toBeNull()

    rerender(
      <AvatarGroup max={1}>
        <Avatar fallback="A" />
        <Avatar fallback="B" />
        <AvatarGroup.Count />
      </AvatarGroup>,
    )
    expect(screen.getByText('+1')).not.toBeNull()
  })

  it('显式 Count 支持 asChild 交互按钮', () => {
    const onClick = vi.fn()
    render(
      <AvatarGroup>
        <Avatar fallback="A" />
        <AvatarGroup.Count asChild>
          <button type="button" onClick={onClick}>
            查看全部
          </button>
        </AvatarGroup.Count>
      </AvatarGroup>,
    )

    const button = screen.getByRole('button', { name: '查看全部' })
    fireEvent.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(button.getAttribute('data-avatar-group-count')).not.toBeNull()
  })

  it('函数 children 可与 asChild 交互按钮组合', () => {
    const onClick = vi.fn()
    render(
      <AvatarGroup max={1}>
        <Avatar fallback="A" />
        <Avatar fallback="B" />
        <AvatarGroup.Count asChild>
          {(state) => (
            <button type="button" onClick={onClick}>
              查看 {state.remaining} 人
            </button>
          )}
        </AvatarGroup.Count>
      </AvatarGroup>,
    )

    const button = screen.getByRole('button', { name: '查看 1 人' })
    fireEvent.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(button.getAttribute('data-avatar-group-count')).not.toBeNull()
  })
})

describe('avatar group geometry', () => {
  it('组尺寸/圆角下发到 Count 与 Avatar，局部 props 可覆盖', () => {
    const { rerender } = render(
      <AvatarGroup size="sm" rounded="full">
        <Avatar data-testid="avatar" fallback="A" />
        <Avatar data-testid="avatar-lg" fallback="B" size="lg" />
        <AvatarGroup.Count data-testid="count" />
      </AvatarGroup>,
    )

    expect(screen.getByTestId('avatar').className).toContain('h-8 w-8')
    expect(screen.getByTestId('avatar').className).toContain('rounded-full')
    expect(screen.getByTestId('avatar-lg').className).toContain('h-10 w-10')
    expect(screen.getByTestId('count').className).toContain('h-8 w-8')
    expect(screen.getByTestId('count').className).toContain('rounded-full')

    rerender(
      <AvatarGroup size="sm" rounded="full">
        <AvatarGroup.Count data-testid="count-lg" size="lg" />
      </AvatarGroup>,
    )
    expect(screen.getByTestId('count-lg').className).toContain('h-10 w-10')
  })

  it('布局轴与 stackOrder 落到组根 class', () => {
    const { container } = render(
      <AvatarGroup overlap="lg" seam="sm" stackOrder="firstOnTop">
        <Avatar fallback="A" />
      </AvatarGroup>,
    )
    const root = container.querySelector('[data-avatar-group-root]')!
    expect(root.className).toContain('--avatar-group-overlap:--spacing(-3.5)')
    expect(root.className).toContain('*:ring-2')
    expect(root.className).toContain('sibling-count()')
    expect(root.getAttribute('data-avatar-group-root')).not.toBeNull()
  })

  it('seam 默认 md，none 关闭环宽', () => {
    const { container, rerender } = render(
      <AvatarGroup>
        <Avatar fallback="A" />
      </AvatarGroup>,
    )
    expect(container.querySelector('[data-avatar-group-root]')!.className).toContain('*:ring-3')

    rerender(
      <AvatarGroup seam="none">
        <Avatar fallback="A" />
      </AvatarGroup>,
    )
    expect(container.querySelector('[data-avatar-group-root]')!.className).toContain('*:ring-0')
  })

  it('嵌套 AvatarGroup 各自使用自己的几何缺省，不继承外层', () => {
    render(
      <AvatarGroup size="sm">
        <AvatarGroup>
          <Avatar data-testid="inner" fallback="A" />
        </AvatarGroup>
        <Avatar data-testid="outer" fallback="B" />
      </AvatarGroup>,
    )

    expect(screen.getByTestId('outer').className).toContain('h-8 w-8')
    expect(screen.getByTestId('inner').className).toContain('h-9 w-9')
  })
})

describe('avatar group appearance', () => {
  it('组 variant/intent 下发到 Avatar 与 Count，组根保持纯布局', () => {
    const { container } = render(
      <AvatarGroup variant="solid" intent="primary">
        <Avatar data-testid="avatar" fallback="A" />
        <AvatarGroup.Count data-testid="count" />
      </AvatarGroup>,
    )

    expect(screen.getByTestId('avatar').className).toContain('bg-primary')
    expect(screen.getByTestId('avatar').className).toContain('text-on-primary')
    expect(screen.getByTestId('count').className).toContain('bg-primary')
    expect(screen.getByTestId('count').className).toContain('text-on-primary')
    expect(container.querySelector('[data-avatar-group-root]')?.className).not.toContain('bg-primary')
  })

  it('默认组 Count 保持 subtle neutral 观感', () => {
    render(
      <AvatarGroup>
        <AvatarGroup.Count data-testid="count" />
      </AvatarGroup>,
    )

    expect(screen.getByTestId('count').className).toContain('bg-ui')
    expect(screen.getByTestId('count').className).toContain('text-ink-dim')
  })

  it('Avatar 与 Count 可局部覆盖组的 variant/intent', () => {
    render(
      <AvatarGroup variant="solid" intent="primary">
        <Avatar data-testid="avatar" variant="outline" intent="danger" fallback="A" />
        <AvatarGroup.Count data-testid="count" variant="subtle" intent="neutral" />
      </AvatarGroup>,
    )

    const avatar = screen.getByTestId('avatar')
    expect(avatar.className).toContain('border-2')
    expect(avatar.className).toContain('border-danger-seam')
    expect(avatar.className).toContain('text-danger-ink-dim')

    const count = screen.getByTestId('count')
    expect(count.className).toContain('bg-ui')
    expect(count.className).toContain('text-ink-dim')
    expect(count.className).not.toContain('bg-primary')
  })

  it('Count 跟随 outline / surface 时补齐 border-2', () => {
    const { rerender } = render(
      <AvatarGroup variant="outline" intent="primary">
        <AvatarGroup.Count data-testid="count" />
      </AvatarGroup>,
    )

    expect(screen.getByTestId('count').className).toContain('border-2')
    expect(screen.getByTestId('count').className).toContain('border-primary-seam')
    expect(screen.getByTestId('count').className).toContain('bg-primary-canvas')

    rerender(
      <AvatarGroup variant="surface" intent="info">
        <AvatarGroup.Count data-testid="count" />
      </AvatarGroup>,
    )

    expect(screen.getByTestId('count').className).toContain('border-2')
    expect(screen.getByTestId('count').className).toContain('bg-info-ui')
  })
})
