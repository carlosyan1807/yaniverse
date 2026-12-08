// @vitest-environment jsdom
import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { viewportEmitter } from './shared.ts'
import { useViewportRef } from './use-viewport-ref.ts'
import { useViewportState } from './use-viewport-state.ts'

/**
 * jsdom 没有 requestAnimationFrame，mock 为 setTimeout(cb, 0) 等价形式。
 * 与 toolkit viewport-emitter.test.ts 的 stubRaf 保持同构。
 */
function stubRaf(): void {
  vi.stubGlobal(
    'requestAnimationFrame',
    (cb: FrameRequestCallback): number => setTimeout(() => cb(0)) as unknown as number,
  )
  vi.stubGlobal('cancelAnimationFrame', (id: number): void => {
    clearTimeout(id as unknown as ReturnType<typeof setTimeout>)
  })
}

/** 等待 rAF flush 完成（setTimeout 0 + 一点缓冲） */
function waitForFlush(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 16))
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/** jsdom 不实现滚动（scrollY 恒 0），以自有属性遮蔽原型 getter 模拟滚动位置变化 */
function setScrollY(value: number): void {
  Object.defineProperty(window, 'scrollY', { value, configurable: true, writable: true })
}

describe('useViewportState', () => {
  beforeEach(() => {
    stubRaf()
    setScrollY(0)
  })
  afterEach(() => {
    viewportEmitter.dispose()
    Reflect.deleteProperty(window, 'scrollY')
    vi.unstubAllGlobals()
  })

  it('mount 后返回当前 viewport 状态', () => {
    const { result } = renderHook(() => useViewportState())
    expect(result.current).not.toBeNull()
    expect(result.current!.width).toBeGreaterThan(0)
  })

  it('状态未变的事件帧返回引用保持稳定（P0 防回归，钩子层）', async () => {
    const { result } = renderHook(() => useViewportState({ channels: 'scroll' }))
    const initial = result.current
    expect(initial).not.toBeNull()

    act(() => {
      window.dispatchEvent(new Event('scroll'))
    })
    await act(async () => {
      await waitForFlush()
    })

    // 修复前：timestamp 每帧漂移 → 快照引用每帧替换 → 钩子返回值随之变化
    expect(result.current).toBe(initial)
  })

  it('非 throttle 模式他因重渲染不追赶未订阅通道的变化（N1 通道隔离防回归）', async () => {
    const { result, rerender } = renderHook(
      ({ nonce }: { nonce: number }) => ({
        vp: useViewportState({ channels: 'resize' }),
        nonce,
      }),
      { initialProps: { nonce: 0 } },
    )

    const initial = result.current.vp
    expect(initial).not.toBeNull()
    expect(initial!.scrollY).toBe(0)

    // 模拟真实场景：存在另一个 scroll 消费者（emitter 按引用计数挂原生 listener，
    // 无 scroll 订阅者时 scroll 事件根本到不了 emitter）
    const stopScrollConsumer = viewportEmitter.subscribe('scroll', () => {})

    // scroll 通道状态真实变化（全局快照引用切换），但本钩子只订阅 resize——未收到通知
    setScrollY(100)
    act(() => {
      window.dispatchEvent(new Event('scroll'))
    })
    await act(async () => {
      await waitForFlush()
    })
    expect(result.current.vp).toBe(initial)

    // 他因重渲染（父级传新 props）→ 不得追赶未订阅通道的全局状态变化
    // 修复前：getSnapshot 直读 emitter 实时值 → 渲染期发现新引用 → 追赶渲染
    rerender({ nonce: 1 })
    expect(result.current.vp).toBe(initial)

    // 真正的 resize 事件 → 收到通知并追赶，读到的是含最新 scrollY 的全局状态
    act(() => {
      window.dispatchEvent(new Event('resize'))
    })
    await act(async () => {
      await waitForFlush()
    })
    expect(result.current.vp).not.toBe(initial)
    expect(result.current.vp!.scrollY).toBe(100)
    stopScrollConsumer()
  })

  it('throttle 模式下窗口内他因重渲染不追赶最新值（F2 防回归）', async () => {
    const { result, rerender } = renderHook(
      ({ nonce }: { nonce: number }) => ({
        vp: useViewportState({ channels: 'scroll', throttle: 300 }),
        nonce,
      }),
      { initialProps: { nonce: 0 } },
    )

    const initial = result.current.vp
    expect(initial).not.toBeNull()
    expect(initial!.scrollY).toBe(0)

    // 状态真实变化：emitter 快照在本帧切换，但节流窗口未过
    setScrollY(100)
    act(() => {
      window.dispatchEvent(new Event('scroll'))
    })
    await act(async () => {
      await waitForFlush()
    })

    // 节流 onStoreChange 尚未触发 → 钩子返回保持旧引用
    expect(result.current.vp).toBe(initial)

    // 他因重渲染（父级传新 props）→ 仍不应追赶
    // 修复前：getSnapshot 直读 emitter 实时值 → React 渲染期发现值变化 → 强制追赶渲染
    rerender({ nonce: 1 })
    expect(result.current.vp).toBe(initial)

    // 节流窗口过后 trailing 触发 → 追赶到最新状态
    await act(async () => {
      await sleep(450)
    })
    expect(result.current.vp).not.toBe(initial)
    expect(result.current.vp!.scrollY).toBe(100)
  }, 10000)

  it('includeSignals: true 时返回类型收窄为 ViewportSignals（编译期断言）', () => {
    const { result } = renderHook(() => useViewportState({ includeSignals: true }))
    // 收窄失败时这两行会产生类型错误（typecheck 捕获）
    expect(result.current?.scrollCount).toBe(0)
    expect(result.current?.orientationCount).toBe(0)
  })
})

describe('useViewportRef', () => {
  beforeEach(() => stubRaf())
  afterEach(() => {
    viewportEmitter.dispose()
    vi.unstubAllGlobals()
  })

  it('mount 后可读取最新状态且不触发重渲染', () => {
    const { result } = renderHook(() => useViewportRef({ channels: 'scroll' }))
    const vp = result.current()
    expect(vp).not.toBeNull()
    expect(vp!.width).toBeGreaterThan(0)
  })

  it('getter 引用稳定', () => {
    const { result, rerender } = renderHook(() => useViewportRef())
    const first = result.current
    rerender()
    expect(result.current).toBe(first)
  })

  it('includeSignals: true 时返回函数类型收窄（编译期断言）', () => {
    const { result } = renderHook(() => useViewportRef({ includeSignals: true }))
    expect(result.current()?.resizeCount).toBe(0)
  })
})
