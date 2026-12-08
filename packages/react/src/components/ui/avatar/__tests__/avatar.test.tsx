// @vitest-environment jsdom
// AvatarFallback：string children 即名字（走 getInitials），非 string 原样；
// 完全体：无 src 直接 initials；有 src + delayMs={0} 即时 spinner（jsdom 永不 loaded）。

import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { StrictMode } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { Avatar } from '../index.ts'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.useRealTimers()
})

describe('avatar fallback initials', () => {
  it('西文名取首末段首字母', () => {
    const { queryByText } = render(
      <Avatar>
        <Avatar.Fallback>John Doe</Avatar.Fallback>
      </Avatar>,
    )
    expect(screen.getByText('JD')).not.toBeNull()
    expect(queryByText('John Doe')).toBeNull()
  })

  it('中文名单段只取一字', () => {
    render(
      <Avatar>
        <Avatar.Fallback>陈晨</Avatar.Fallback>
      </Avatar>,
    )
    expect(screen.getByText('陈')).not.toBeNull()
  })

  it('非 string 原样渲染（逐字展示逃生舱）', () => {
    render(
      <Avatar>
        <Avatar.Fallback>
          <span data-testid="raw">全文展示</span>
        </Avatar.Fallback>
      </Avatar>,
    )
    expect(screen.getByTestId('raw').textContent).toBe('全文展示')
  })

  it('delayMs：delay 内空占位', () => {
    const { queryByText } = render(
      <Avatar>
        <Avatar.Fallback delayMs={2000}>John Doe</Avatar.Fallback>
      </Avatar>,
    )
    expect(queryByText('JD')).toBeNull()
  })

  it('delayMs={0}：即时渲染', () => {
    render(
      <Avatar>
        <Avatar.Fallback delayMs={0}>John Doe</Avatar.Fallback>
      </Avatar>,
    )
    expect(screen.getByText('JD')).not.toBeNull()
  })

  it('loadingIndicator：!loaded 且 delay 过后展示（无图即永 loading，常驻转）', () => {
    const { container, queryByText } = render(
      <Avatar>
        <Avatar.Fallback delayMs={0} loadingIndicator={<span data-testid="sp">转</span>}>
          John Doe
        </Avatar.Fallback>
      </Avatar>,
    )
    expect(screen.getByTestId('sp').textContent).toBe('转')
    expect(queryByText('JD')).toBeNull()
    expect(container.querySelector('svg')).toBeNull()
  })

  it('loadingIndicator 缺省回落 children 内容', () => {
    const { container } = render(
      <Avatar>
        <Avatar.Fallback delayMs={0}>John Doe</Avatar.Fallback>
      </Avatar>,
    )
    expect(screen.getByText('JD')).not.toBeNull()
    expect(container.querySelector('svg')).toBeNull()
  })

  it('完全体 loadingIndicator 可覆盖', () => {
    const { container, queryByText } = render(
      <Avatar
        src="https://example.com/x.png"
        fallback="John Doe"
        delayMs={0}
        loadingIndicator={<span data-testid="custom-sp">转</span>}
      />,
    )
    expect(screen.getByTestId('custom-sp').textContent).toBe('转')
    expect(queryByText('JD')).toBeNull()
    expect(container.querySelector('svg')).toBeNull()
  })

  it('完全体 loadingIndicator={null}：空占位（无菊花无字）', () => {
    const { container, queryByText } = render(
      <Avatar src="https://example.com/x.png" fallback="John Doe" delayMs={0} loadingIndicator={null} />,
    )
    expect(container.querySelector('svg')).toBeNull()
    expect(queryByText('JD')).toBeNull()
  })

  it('onError 合并：内部切 initials + 用户回调都执行', () => {
    const onError = vi.fn()
    const { container } = render(
      <Avatar src="https://example.com/x.png" fallback="John Doe" delayMs={0} onError={onError} />,
    )
    fireEvent.error(container.querySelector('img')!)
    expect(onError).toHaveBeenCalledTimes(1)
    expect(screen.getByText('JD')).not.toBeNull()
  })

  it('img 属性透传（crossOrigin/sizes/srcSet/loading/fetchPriority/decoding）', () => {
    const { container } = render(
      <Avatar
        src="https://example.com/x.png"
        fallback="John Doe"
        crossOrigin="anonymous"
        sizes="96px"
        srcSet="https://example.com/x@2x.png 2x"
        loading="lazy"
        fetchPriority="high"
        decoding="sync"
      />,
    )
    const img = container.querySelector('img')!
    expect(img.getAttribute('crossorigin')).toBe('anonymous')
    expect(img.getAttribute('sizes')).toBe('96px')
    expect(img.getAttribute('srcset')).toBe('https://example.com/x@2x.png 2x')
    expect(img.getAttribute('loading')).toBe('lazy')
    expect(img.getAttribute('fetchpriority')).toBe('high')
    expect(img.getAttribute('decoding')).toBe('sync')
  })

  it('decoding 缺省 async（统一各 UA 的 auto 解码时序分歧）', () => {
    const { container } = render(<Avatar src="https://example.com/x.png" fallback="John Doe" />)
    expect(container.querySelector('img')!.getAttribute('decoding')).toBe('async')
  })
})

describe('avatar initials 控制', () => {
  it('initials={false}：string 直显不缩写', () => {
    render(
      <Avatar>
        <Avatar.Fallback initials={false}>John Doe</Avatar.Fallback>
      </Avatar>,
    )
    expect(screen.getByText('John Doe')).not.toBeNull()
  })

  it('initials={{ maxLength: 1 }}：透传 toolkit 项数上限', () => {
    render(
      <Avatar>
        <Avatar.Fallback initials={{ maxLength: 1 }}>John Doe</Avatar.Fallback>
      </Avatar>,
    )
    expect(screen.getByText('J')).not.toBeNull()
  })

  it('initials={{ uppercase: false }}：透传大小写', () => {
    render(
      <Avatar>
        <Avatar.Fallback initials={{ uppercase: false }}>john doe</Avatar.Fallback>
      </Avatar>,
    )
    expect(screen.getByText('jd')).not.toBeNull()
  })

  it('完全体 initials 透传：false 直显（fallback 仍参与 alt 回落）', () => {
    const { container } = render(
      <Avatar src="https://example.com/x.png" fallback="John Doe" initials={false} delayMs={0} />,
    )
    const img = container.querySelector('img')!
    expect(img.getAttribute('alt')).toBe('John Doe')
    // loading 分支轮不到内容（jsdom 永不 loaded，spinner 常驻）；error 立见字处验证直显
    fireEvent.error(img)
    expect(screen.getByText('John Doe')).not.toBeNull()
  })
})

describe('avatar group count', () => {
  it('计数 string 不缩写：+3 不被 getInitials 吃成 +（bug 回归）', () => {
    render(
      <Avatar.Group>
        <Avatar fallback="John Doe" />
        <Avatar.GroupCount>+3</Avatar.GroupCount>
      </Avatar.Group>,
    )
    expect(screen.getByText('+3')).not.toBeNull()
  })

  it('onClick 形态同样直显', () => {
    render(
      <Avatar.Group>
        <Avatar fallback="John Doe" />
        <Avatar.GroupCount onClick={() => undefined}>+2</Avatar.GroupCount>
      </Avatar.Group>,
    )
    expect(screen.getByText('+2')).not.toBeNull()
    expect(screen.getByRole('button')).not.toBeNull()
  })
})

describe('avatar 完全体', () => {
  it('无 src：直接 initials，无 spinner', () => {
    const { container } = render(<Avatar fallback="John Doe" />)
    expect(screen.getByText('JD')).not.toBeNull()
    expect(container.querySelector('svg')).toBeNull()
  })

  it('有 src + delayMs={0}：即时 spinner（jsdom 永 loading）', () => {
    const { container, queryByText } = render(
      <Avatar src="https://example.com/x.png" fallback="John Doe" delayMs={0} />,
    )
    expect(container.querySelector('svg')).not.toBeNull()
    expect(queryByText('JD')).toBeNull()
  })

  it('有 src + 缺省 delay：delay 内空占位（无 spinner 无字）', () => {
    const { container, queryByText } = render(<Avatar src="https://example.com/x.png" fallback="John Doe" />)
    expect(container.querySelector('svg')).toBeNull()
    expect(queryByText('JD')).toBeNull()
  })

  it('children 逃生：完全接管，并提示被忽略的自动参数', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined)
    render(
      <Avatar src="https://example.com/x.png" fallback="John Doe">
        <span data-testid="custom">自定义</span>
      </Avatar>,
    )
    expect(screen.getByTestId('custom').textContent).toBe('自定义')
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('[Avatar] children 已接管自动组装'))
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('src'))
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('fallback'))
  })

  it('delay 超时后出 spinner（timer 链路回归）', () => {
    vi.useFakeTimers()
    const { container } = render(<Avatar src="https://example.com/x.png" fallback="John Doe" />)
    expect(container.querySelector('svg')).toBeNull()
    act(() => {
      vi.advanceTimersByTime(300)
    })
    expect(container.querySelector('svg')).not.toBeNull()
  })

  it('StrictMode 下 timer 链路同样工作', () => {
    vi.useFakeTimers()
    const { container } = render(
      <StrictMode>
        <Avatar src="https://example.com/x.png" fallback="John Doe" />
      </StrictMode>,
    )
    act(() => {
      vi.advanceTimersByTime(300)
    })
    expect(container.querySelector('svg')).not.toBeNull()
  })

  it('src 切换重置 error 态：A 失败 → B 重新加载（errored 随 key 重建）', () => {
    const { container, rerender } = render(<Avatar src="https://example.com/a.png" fallback="John Doe" delayMs={0} />)
    // A 失败：img 卸载，立见字
    fireEvent.error(container.querySelector('img')!)
    expect(container.querySelector('img')).toBeNull()
    expect(screen.getByText('JD')).not.toBeNull()
    // 切 B：key 重建 AvatarContent，errored 归零，img 回来
    rerender(<Avatar src="https://example.com/b.png" fallback="John Doe" delayMs={0} />)
    const img = container.querySelector('img')
    expect(img).not.toBeNull()
    expect(img!.getAttribute('src')).toBe('https://example.com/b.png')
  })

  it('src 切换重置 delay：A 已常驻 spinner → B 回到空占位并重启计时', () => {
    vi.useFakeTimers()
    const { container, rerender } = render(<Avatar src="https://example.com/a.png" fallback="John Doe" delayMs={300} />)
    // A：delay 过后 spinner 常驻
    act(() => {
      vi.advanceTimersByTime(300)
    })
    expect(container.querySelector('svg')).not.toBeNull()
    // 切 B：key 重建 Fallback，delay 计时重启，回到空占位（无 spinner 无字）
    rerender(<Avatar src="https://example.com/b.png" fallback="John Doe" delayMs={300} />)
    expect(container.querySelector('svg')).toBeNull()
    // B 的 delay 完整跑完才出 spinner（证明是重启而非永久卡住）
    act(() => {
      vi.advanceTimersByTime(300)
    })
    expect(container.querySelector('svg')).not.toBeNull()
  })
})
