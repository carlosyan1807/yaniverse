import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

/**
 * 全局测试补缺（setupFiles，逐测试环境执行）：
 * - `cleanup` 兜底：testing-library 的自动清理依赖全局 `afterEach`（globals: false
 *   下不存在），此处显式注册——漏写 `afterEach(cleanup)` 的新测试不再跨用例叠加
 *   DOM；node 环境（非 DOM 测试）无 `document`，跳过。
 * - `IntersectionObserver`：zag scroll-area machine 的 `trackViewportVisibility`
 *   依赖它追踪 viewport 可见性——`Table.ScrollContainer` 接入 ark ScrollArea 后
 *   进入测试宿主，jsdom 缺失该构造器会抛 uncaught exception（断言不受影响但
 *   vitest 以 unhandled errors 退出）。存在即不覆盖（真实浏览器环境照走原生）。
 * - `ResizeObserver`：zag `trackContentResize` 的观察器（Content 部件就位后
 *   才会注册；缺席 Content 时该 effect early return，故此 stub 在 2026-09-08
 *   Content 修复后才暴露）。同上，存在即不覆盖。
 *
 * 两个 observer 用普通赋值而非 `vi.stubGlobal`：用例内的 `vi.unstubAllGlobals()`
 * （如 use-viewport 的 raf stub 清理）不应连带撤销本文件的补缺。
 */
if (typeof document !== 'undefined') {
  afterEach(cleanup)
}

// jsdom 无 scrollIntoView（滚动类组件与应用层配方会调用）：空实现即可
if (typeof Element !== 'undefined' && !Element.prototype.scrollIntoView) {
  Element.prototype.scrollIntoView = () => {}
}

if (!('IntersectionObserver' in globalThis)) {
  class IntersectionObserverStub {
    root: Element | Document | null = null
    rootMargin = ''
    thresholds: number[] = []

    observe(): void {}
    unobserve(): void {}
    disconnect(): void {}
    takeRecords(): IntersectionObserverEntry[] {
      return []
    }
  }
  globalThis.IntersectionObserver = IntersectionObserverStub as unknown as typeof IntersectionObserver
}

if (!('ResizeObserver' in globalThis)) {
  class ResizeObserverStub {
    observe(): void {}
    unobserve(): void {}
    disconnect(): void {}
  }
  globalThis.ResizeObserver = ResizeObserverStub as unknown as typeof ResizeObserver
}

// jsdom 未实现 Web Animations API；@dnd-kit/dom 的 Feedback/DOMRectangle 会在
// 拖拽会话中调用 document.getAnimations()，缺失会抛 unhandled rejection。
if (typeof Document !== 'undefined' && !Document.prototype.getAnimations) {
  Document.prototype.getAnimations = () => []
}
if (typeof Element !== 'undefined' && !Element.prototype.getAnimations) {
  Element.prototype.getAnimations = () => []
}

// jsdom 未实现 matchMedia；@dnd-kit/dom 的 Feedback 检查 prefers-reduced-motion。
if (typeof window !== 'undefined' && !window.matchMedia) {
  window.matchMedia = (query: string) =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList
}

// jsdom 也没有 WAAPI 的 Element.animate；dnd-kit Feedback 的 drop animation 会调用。
if (typeof Element !== 'undefined' && !Element.prototype.animate) {
  Element.prototype.animate = (() =>
    ({
      cancel: () => {},
      finish: () => {},
      play: () => {},
      pause: () => {},
      reverse: () => {},
      persist: () => {},
      updatePlaybackRate: () => {},
      commitStyles: () => {},
      finished: Promise.resolve(),
      ready: Promise.resolve(),
      currentTime: 0,
      playState: 'finished',
      replaceState: 'removed',
      startTime: null,
      playbackRate: 1,
      effect: null,
      timeline: null,
      id: '',
      pending: false,
      onfinish: null,
      oncancel: null,
      onremove: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }) as unknown as Animation) as Element['animate']
}

// jsdom 没有 PointerEvent；dnd-kit 的 isPointerEvent 使用 instanceof 判定。
if (typeof window !== 'undefined' && !window.PointerEvent) {
  class PointerEventPolyfill extends MouseEvent {
    pointerId = 0
    pointerType = 'mouse'
    isPrimary = true
    width = 1
    height = 1
    pressure = 0
    tangentialPressure = 0
    tiltX = 0
    tiltY = 0
    twist = 0
    altitudeAngle = 0
    azimuthAngle = 0
    constructor(type: string, init: PointerEventInit = {}) {
      super(type, init)
      this.pointerId = init.pointerId ?? 0
      this.pointerType = init.pointerType ?? 'mouse'
      this.isPrimary = init.isPrimary ?? true
    }
  }
  window.PointerEvent = PointerEventPolyfill as unknown as typeof PointerEvent
  globalThis.PointerEvent = PointerEventPolyfill as unknown as typeof PointerEvent
}
