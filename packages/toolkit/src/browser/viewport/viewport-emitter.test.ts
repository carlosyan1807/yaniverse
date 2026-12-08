// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import * as adapters from './adapters.ts'
import type { ViewportSignals, ViewportState } from './types.ts'
import { createViewportEmitter } from './viewport-emitter.ts'

/**
 * jsdom 没有 requestAnimationFrame，mock 为 setTimeout(cb, 0) 等价形式。
 * 用 stubGlobal 替换 globalThis.requestAnimationFrame / cancelAnimationFrame。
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

describe('createViewportEmitter', () => {
  beforeEach(() => stubRaf())
  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('unsubscribe 幂等：多次调用不抛错', () => {
    const emitter = createViewportEmitter()
    const stop = emitter.subscribe('scroll', () => {})
    expect(() => {
      stop()
      stop()
      stop()
    }).not.toThrow()
    emitter.dispose()
  })

  it('首次订阅挂原生 listener', () => {
    const emitter = createViewportEmitter()
    const addSpy = vi.spyOn(window, 'addEventListener')
    const stop = emitter.subscribe('scroll', () => {})
    expect(addSpy).toHaveBeenCalledWith('scroll', expect.any(Function), { passive: true })
    stop()
    emitter.dispose()
  })

  it('引用计数归零时摘除原生 listener', () => {
    const emitter = createViewportEmitter()
    const removeSpy = vi.spyOn(window, 'removeEventListener')
    const stop = emitter.subscribe('scroll', () => {})
    const before = removeSpy.mock.calls.length
    stop()
    const after = removeSpy.mock.calls.length
    expect(after).toBeGreaterThan(before)
    expect(removeSpy.mock.calls.some(([type]) => type === 'scroll')).toBe(true)
    emitter.dispose()
  })

  it('多订阅者共享同一原生 listener', () => {
    const emitter = createViewportEmitter()
    const addSpy = vi.spyOn(window, 'addEventListener')
    addSpy.mockClear()

    const stop1 = emitter.subscribe('scroll', () => {})
    const firstCallCount = addSpy.mock.calls.filter(([t]) => t === 'scroll').length
    const stop2 = emitter.subscribe('scroll', () => {})
    const secondCallCount = addSpy.mock.calls.filter(([t]) => t === 'scroll').length

    // 第二个订阅不应再挂一次（同通道共享）
    expect(secondCallCount).toBe(firstCallCount)

    stop1()
    stop2()
    emitter.dispose()
  })

  it('同帧多事件单次 broadcast', async () => {
    const emitter = createViewportEmitter()
    const cb = vi.fn()
    emitter.subscribe('scroll', cb)
    cb.mockClear()

    window.dispatchEvent(new Event('scroll'))
    window.dispatchEvent(new Event('scroll'))
    window.dispatchEvent(new Event('scroll'))

    await waitForFlush()

    expect(cb).toHaveBeenCalledTimes(1)
    emitter.dispose()
  })

  it('不同通道独立 dirty：scroll 事件不触发 resize 订阅者', async () => {
    const emitter = createViewportEmitter()
    const scrollCb = vi.fn()
    const resizeCb = vi.fn()
    emitter.subscribe('scroll', scrollCb)
    emitter.subscribe('resize', resizeCb)
    scrollCb.mockClear()
    resizeCb.mockClear()

    window.dispatchEvent(new Event('resize'))
    await waitForFlush()

    expect(resizeCb).toHaveBeenCalledTimes(1)
    expect(scrollCb).toHaveBeenCalledTimes(0)
    emitter.dispose()
  })

  it('delta 量纲基于 window.scroll', async () => {
    const emitter = createViewportEmitter()
    const scrollYSpy = vi.spyOn(adapters, 'getWindowScrollY').mockReturnValue(0)

    // 触发初始化，cachedSnapshot.scrollY = 0
    emitter.getSnapshot()

    scrollYSpy.mockReturnValue(100)
    const states: Array<ViewportState> = []
    emitter.subscribe('scroll', (s) => states.push(s))

    window.dispatchEvent(new Event('scroll'))
    await waitForFlush()

    const last = states[states.length - 1]
    expect(last).toBeDefined()
    expect(last!.scrollY).toBe(100)
    expect(last!.scrollDeltaY).toBe(100) // 100 - 0

    scrollYSpy.mockReturnValue(150)
    window.dispatchEvent(new Event('scroll'))
    await waitForFlush()

    const final = states[states.length - 1]
    expect(final).toBeDefined()
    expect(final!.scrollY).toBe(150)
    expect(final!.scrollDeltaY).toBe(50) // 150 - 100

    emitter.dispose()
  })

  it('scrollDirection 单轴：仅 deltaY 推 up/down，deltaY=0 保持上次', async () => {
    const emitter = createViewportEmitter()
    vi.spyOn(adapters, 'getWindowScrollY').mockReturnValue(0)
    emitter.getSnapshot()

    const states: Array<ViewportState> = []
    emitter.subscribe('scroll', (s) => states.push(s))

    // 下滚
    vi.spyOn(adapters, 'getWindowScrollY').mockReturnValue(50)
    window.dispatchEvent(new Event('scroll'))
    await waitForFlush()
    expect(states[states.length - 1]!.scrollDirection).toBe('down')

    // 静止（delta=0）保持上次
    window.dispatchEvent(new Event('scroll'))
    await waitForFlush()
    expect(states[states.length - 1]!.scrollDirection).toBe('down')

    // 上滚
    vi.spyOn(adapters, 'getWindowScrollY').mockReturnValue(20)
    window.dispatchEvent(new Event('scroll'))
    await waitForFlush()
    expect(states[states.length - 1]!.scrollDirection).toBe('up')

    emitter.dispose()
  })

  it('includeSignals: true 时回调含信号字段', async () => {
    const emitter = createViewportEmitter()
    const states: Array<ViewportSignals> = []
    // 重载收窄：includeSignals: true 时回调参数即 ViewportSignals，无需强转
    emitter.subscribe('scroll', (s) => states.push(s), {
      includeSignals: true,
    })

    window.dispatchEvent(new Event('scroll'))
    await waitForFlush()

    const last = states[states.length - 1]
    expect(last).toBeDefined()
    expect(last!).toHaveProperty('scrollCount')
    expect(last!.scrollCount).toBeGreaterThan(0)
    emitter.dispose()
  })

  it('includeSignals: false（默认）时回调不含信号字段', async () => {
    const emitter = createViewportEmitter()
    const states: Array<ViewportState> = []
    emitter.subscribe('scroll', (s) => states.push(s))

    window.dispatchEvent(new Event('scroll'))
    await waitForFlush()

    const last = states[states.length - 1]
    expect(last).toBeDefined()
    expect(last!).not.toHaveProperty('scrollCount')
    expect(last!).not.toHaveProperty('resizeCount')
    expect(last!).not.toHaveProperty('visibilityChangeCount')
    emitter.dispose()
  })

  it('immediate: true 立即回放当前快照', () => {
    const emitter = createViewportEmitter()
    const cb = vi.fn()
    emitter.subscribe('scroll', cb, { immediate: true })
    expect(cb).toHaveBeenCalledTimes(1)
    expect(cb.mock.calls[0]?.[0]).not.toBeNull()
    emitter.dispose()
  })

  it('getListenerCount 反映映订阅者增减', () => {
    const emitter = createViewportEmitter()
    expect(emitter.getListenerCount('scroll')).toBe(0)
    const stop1 = emitter.subscribe('scroll', () => {})
    const stop2 = emitter.subscribe('scroll', () => {})
    expect(emitter.getListenerCount('scroll')).toBe(2)
    stop1()
    expect(emitter.getListenerCount('scroll')).toBe(1)
    stop2()
    expect(emitter.getListenerCount('scroll')).toBe(0)
    emitter.dispose()
  })

  it('dispose 后可继续 subscribe（对齐 media-query 语义）', async () => {
    const emitter = createViewportEmitter()
    const cb1 = vi.fn()
    emitter.subscribe('scroll', cb1)
    emitter.dispose()

    // dispose 后再订阅不抛错
    const cb2 = vi.fn()
    const stop = emitter.subscribe('scroll', cb2)

    window.dispatchEvent(new Event('scroll'))
    await waitForFlush()

    expect(cb2).toHaveBeenCalledTimes(1)
    stop()
  })

  it('dispose 后 getSnapshot 重新初始化（D-B 重置语义）', () => {
    const emitter = createViewportEmitter()
    const before = emitter.getSnapshot()
    emitter.dispose()
    const after = emitter.getSnapshot()
    // dispose 后再调 getSnapshot 应触发重新初始化，返回新快照（引用不同）
    expect(after).not.toBeNull()
    expect(after).not.toBe(before)
    emitter.dispose()
  })

  it('shallow equal 不变时不切换快照引用（真实订阅，flush 确实执行）', async () => {
    const emitter = createViewportEmitter()
    vi.spyOn(adapters, 'getWindowScrollY').mockReturnValue(0)
    vi.spyOn(adapters, 'getWindowScrollX').mockReturnValue(0)
    const firstSnapshot = emitter.getSnapshot()

    // 必须先订阅：emitter 按引用计数挂原生 listener，无订阅时事件根本到不了 flush
    const cb = vi.fn()
    emitter.subscribe('scroll', cb)

    // 触发事件但所有字段不变
    window.dispatchEvent(new Event('scroll'))
    await waitForFlush()

    // flush 真实执行的证据：订阅者收到了 broadcast
    expect(cb).toHaveBeenCalledTimes(1)
    // 引用稳定（shallow equal 通过未切换）
    expect(emitter.getSnapshot()).toBe(firstSnapshot)
    emitter.dispose()
  })

  it('微秒递增时钟下状态未变时快照引用仍稳定（P0 防回归）', async () => {
    // 模拟真实浏览器：performance.now() 每次调用都微秒级递增。
    // 修复前 timestamp 每帧读新时钟 → 浅比较必失败 → 引用每帧被替换
    let clock = 1000
    vi.spyOn(globalThis.performance, 'now').mockImplementation(() => {
      clock += 0.321
      return clock
    })

    const emitter = createViewportEmitter()
    vi.spyOn(adapters, 'getWindowScrollY').mockReturnValue(0)
    vi.spyOn(adapters, 'getWindowScrollX').mockReturnValue(0)
    const firstSnapshot = emitter.getSnapshot()

    const cb = vi.fn()
    emitter.subscribe('scroll', cb)
    window.dispatchEvent(new Event('scroll'))
    await waitForFlush()

    expect(cb).toHaveBeenCalledTimes(1)
    expect(emitter.getSnapshot()).toBe(firstSnapshot)
    // timestamp 语义为「状态最后变化时刻」：状态未变则不漂移
    expect(emitter.getSnapshot().timestamp).toBe(firstSnapshot.timestamp)
    emitter.dispose()
  })

  it('状态变化时切换快照引用且 timestamp 更新为变化时刻', async () => {
    const emitter = createViewportEmitter()
    const scrollYSpy = vi.spyOn(adapters, 'getWindowScrollY').mockReturnValue(0)
    const firstSnapshot = emitter.getSnapshot()

    emitter.subscribe('scroll', () => {})
    scrollYSpy.mockReturnValue(100)
    window.dispatchEvent(new Event('scroll'))
    await waitForFlush()

    const secondSnapshot = emitter.getSnapshot()
    expect(secondSnapshot).not.toBe(firstSnapshot)
    expect(secondSnapshot.scrollY).toBe(100)
    expect(secondSnapshot.timestamp).toBeGreaterThan(firstSnapshot.timestamp)
    emitter.dispose()
  })

  it('状态未变时 includeSignals 计数不丢（bfcache pageshow 场景防回归）', async () => {
    const emitter = createViewportEmitter()
    vi.spyOn(adapters, 'getWindowScrollY').mockReturnValue(0)
    vi.spyOn(adapters, 'getWindowScrollX').mockReturnValue(0)
    emitter.getSnapshot()

    const states: Array<ViewportSignals> = []
    emitter.subscribe('scroll', (s) => states.push(s), { includeSignals: true })

    // 两次事件、状态字段全程未变
    window.dispatchEvent(new Event('scroll'))
    await waitForFlush()
    window.dispatchEvent(new Event('scroll'))
    await waitForFlush()

    expect(states).toHaveLength(2)
    // 计数逐帧递增，不因状态未变而丢失
    expect(states[0]!.scrollCount).toBe(1)
    expect(states[1]!.scrollCount).toBe(2)
    // 信号包每帧重建（新引用）
    expect(states[1]).not.toBe(states[0])
    emitter.dispose()
  })

  it('orientation 事件递增 orientationCount', async () => {
    const emitter = createViewportEmitter()
    const states: Array<ViewportSignals> = []
    emitter.subscribe('orientation', (s) => states.push(s), { includeSignals: true })

    window.dispatchEvent(new Event('orientationchange'))
    await waitForFlush()

    expect(states).toHaveLength(1)
    expect(states[0]!.orientationCount).toBe(1)
    emitter.dispose()
  })

  it('resize-only 订阅能收到 visualViewport.resize（M1 解耦防回归）', async () => {
    // jsdom 无 visualViewport，构造带事件注册能力的 fake
    const vvListeners = new Map<string, EventListener>()
    const fakeVisualViewport = {
      width: 800,
      height: 600,
      offsetLeft: 0,
      offsetTop: 0,
      scale: 1,
      addEventListener: vi.fn((type: string, listener: EventListener) => {
        vvListeners.set(type, listener)
      }),
      removeEventListener: vi.fn((type: string) => {
        vvListeners.delete(type)
      }),
    }
    vi.stubGlobal('visualViewport', fakeVisualViewport)

    const emitter = createViewportEmitter()
    const resizeCb = vi.fn()
    // 只订阅 resize，不订阅 scroll——修复前 vv.resize listener 挂在 scroll wiring，此处收不到
    emitter.subscribe('resize', resizeCb)

    expect(fakeVisualViewport.addEventListener).toHaveBeenCalledWith('resize', expect.any(Function), {
      passive: true,
    })

    // 模拟 VKBD 弹起 / pinch zoom 触发的 visualViewport.resize
    vvListeners.get('resize')?.(new Event('resize'))
    await waitForFlush()

    expect(resizeCb).toHaveBeenCalledTimes(1)
    emitter.dispose()
  })

  it('scale 字段流入快照（G1）', () => {
    vi.spyOn(adapters, 'getVisualViewportScale').mockReturnValue(2.5)
    const emitter = createViewportEmitter()
    expect(emitter.getSnapshot().scale).toBe(2.5)
    emitter.dispose()
  })

  it('orientationAngle 字段流入快照（N4）', () => {
    vi.spyOn(adapters, 'getOrientationAngle').mockReturnValue(180)
    const emitter = createViewportEmitter()
    expect(emitter.getSnapshot().orientationAngle).toBe(180)
    emitter.dispose()
  })

  it('多通道订阅者同帧多通道 dirty 只通知一次（N3 防回归）', async () => {
    const emitter = createViewportEmitter()
    const cb = vi.fn()
    emitter.subscribe(['scroll', 'resize'], cb)
    cb.mockClear()

    // 同帧两通道事件
    window.dispatchEvent(new Event('scroll'))
    window.dispatchEvent(new Event('resize'))
    await waitForFlush()

    // 修复前：按通道逐个 broadcast，同一 entry 被调用两次（同载荷纯冗余）
    expect(cb).toHaveBeenCalledTimes(1)
    emitter.dispose()
  })

  it('回调内同步重入的事件不被吞掉（N2 防回归）', async () => {
    const emitter = createViewportEmitter()
    const scrollYSpy = vi.spyOn(adapters, 'getWindowScrollY').mockReturnValue(0)
    emitter.getSnapshot()

    const states: Array<ViewportState> = []
    let reentered = false
    emitter.subscribe('scroll', (s) => {
      states.push(s)
      if (!reentered) {
        reentered = true
        scrollYSpy.mockReturnValue(100)
        // 同步重入：回调内派发新事件（模拟回调中 dispatchEvent / 同步滚动）
        window.dispatchEvent(new Event('scroll'))
      }
    })

    window.dispatchEvent(new Event('scroll'))
    await waitForFlush()
    // 首帧 broadcast 已送达（重入前状态）
    expect(states.length).toBeGreaterThanOrEqual(1)
    expect(states[0]!.scrollY).toBe(0)

    // 重入事件应调度新帧并通知——修复前 dirty 标记被本帧 clear() 吞掉，
    // 状态静默更新而订阅者零通知
    await waitForFlush()
    const last = states[states.length - 1]
    expect(last).toBeDefined()
    expect(last!.scrollY).toBe(100)
    emitter.dispose()
  })
})
