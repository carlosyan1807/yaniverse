import type { ScrollDirection } from './get-scroll-direction.ts'

/**
 * 事件通道。四通道归一映射：
 *
 * - `'scroll'`：`window.scroll` + `visualViewport.scroll`（同帧去重）
 * - `'resize'`：`window.resize` + `visualViewport.resize`（同帧去重）
 * - `'orientation'`：`screen.orientation.change` + `window.orientationchange`（去重）
 * - `'visibility'`：`document.visibilitychange` + `window.pageshow`（仅 bfcache 恢复有效）
 *
 * 消费者按需订阅，仅指定通道变化时收到回调。
 */
export type ViewportChannel = 'scroll' | 'resize' | 'orientation' | 'visibility'

/**
 * Viewport 状态快照 — 不含信号计数。
 *
 * 所有数值字段量纲拆分：
 * - 滚动坐标 / 位移量基于 `window.scrollX/Y`（页面级滚动）
 * - 视口相对 layout viewport 的偏移单独成字段（基于 `visualViewport.offsetLeft/Top`）
 *
 * 性能要点：所有字段均为原始值，便于
 * {@link isShallowEqual} 进行 O(n) 高频比较。
 */
export type ViewportState = {
  /** 视口宽（CSS 像素），优先取 `visualViewport.width`，fallback `window.innerWidth` */
  width: number
  /** 视口高（CSS 像素），优先取 `visualViewport.height`，fallback `window.innerHeight` */
  height: number
  /** 页面 X 滚动坐标（`window.scrollX`） */
  scrollX: number
  /** 页面 Y 滚动坐标（`window.scrollY`） */
  scrollY: number
  /** 距上次通知的页面 X 位移（基于 `window.scrollX` 量纲） */
  scrollDeltaX: number
  /** 距上次通知的页面 Y 位移（基于 `window.scrollY` 量纲） */
  scrollDeltaY: number
  /** 滚动方向，仅描述纵向；`null` 表示尚未发生非零位移 */
  scrollDirection: ScrollDirection
  /** 是否存在横向位移（`scrollDeltaX ≠ 0`），独立于 `scrollDirection` */
  isHorizontalScroll: boolean
  /** 视口相对 layout viewport 的 X 偏移（基于 `visualViewport.offsetLeft`） */
  visualViewportOffsetX: number
  /** 视口相对 layout viewport 的 Y 偏移（基于 `visualViewport.offsetTop`） */
  visualViewportOffsetY: number
  /** pinch zoom 缩放比例（`visualViewport.scale`）；桌面 / SSR 为 `1` */
  scale: number
  /** 屏幕方向（二元折叠；倒置竖屏与正常竖屏同为 `'portrait'`，用 {@link orientationAngle} 区分） */
  orientation: 'portrait' | 'landscape'
  /** 屏幕朝向角度（`screen.orientation.angle`），相对自然朝向顺时针；不支持时为 `0` */
  orientationAngle: number
  /** 页面可见性（`document.visibilityState` 折叠为二元） */
  visibility: 'visible' | 'hidden'
  /** 设备像素比（`window.devicePixelRatio`） */
  dpr: number
  /**
   * 状态**最后变化时刻**（`performance.now()`）。
   *
   * 状态未变时该值与快照引用一同保持稳定（不参与时钟漂移），
   * 仅在浅比较判定变化的瞬间刷新。
   */
  timestamp: number
}

/**
 * Viewport 信号包 — 在 {@link ViewportState} 基础上附加单调递增计数。
 *
 * 计数器用于「事件计数」语义，不同于状态字段：
 * - 同一通道多次事件触发计数值递增
 * - 即使状态字段未变（如 visibility 切回 visible 两回），计数仍累计
 *
 * 应在订阅 options 中显式 `includeSignals: true` 启用，
 * 默认关闭是为了让浅比较成本低、状态包更小。
 */
export type ViewportSignals = ViewportState & {
  /** `orientation` 通道事件累计触发次数 */
  orientationCount: number
  /** `resize` 通道事件累计触发次数 */
  resizeCount: number
  /** `scroll` 通道事件累计触发次数 */
  scrollCount: number
  /** `visibility` 通道事件累计触发次数 */
  visibilityChangeCount: number
}

/** {@link ViewportState} 或附带信号的联合类型 */
export type ViewportSnapshot = ViewportState | ViewportSignals

/**
 * 订阅选项。
 *
 * - `immediate`：首次订阅是否立即用当前快照回调一次（默认 `false`）。
 *   React 层用 {@link useSyncExternalStore} 时**不应**开启，
 *   其自带首次同步取值；纯 DOM 调用方按需开启。
 * - `includeSignals`：是否在回调中携带信号字段（默认 `false`）。
 */
export type SubscribeOptions = {
  immediate?: boolean
  includeSignals?: boolean
}

/**
 * Viewport 监听器回调签名。状态包类型由 `includeSignals` 决定。
 */
export type ViewportCallback<S extends ViewportSnapshot = ViewportState> = (state: S) => void

/**
 * Viewport Emitter 实例 — 由 {@link createViewportEmitter} 创建。
 *
 * 模块设计：工厂返回 + 引用计数驱动原生 listener。
 * `subscribe` 首次订阅时挂对应通道原生 listener；
 * 同通道所有订阅退订后自动摘掉原生 listener。
 *
 * 内部 rAF 合批：按通道独立 dirty 标记，
 * rAF tick 中只 broadcast 当前帧 dirty 通道的订阅者。
 */
export type ViewportEmitter = {
  /**
   * 订阅指定通道集合。回调状态包类型按 `opts.includeSignals` 重载收窄：
   *
   * - `includeSignals: true` → 回调接收 {@link ViewportSignals}
   * - 缺省 / `false` → 回调接收 {@link ViewportState}
   *
   * 注意：`channels` 传**空数组**注册零通道——除 `immediate` 回放外回调永不触发
   * （「空 → 全部通道」的归一化发生在 react 钩子层，emitter 层不做此推断）。
   *
   * @returns 取消订阅函数；多次调用是安全的（幂等）。
   */
  subscribe: {
    (
      channels: ViewportChannel | ViewportChannel[],
      callback: ViewportCallback<ViewportSignals>,
      opts: SubscribeOptions & { includeSignals: true },
    ): () => void
    (
      channels: ViewportChannel | ViewportChannel[],
      callback: ViewportCallback<ViewportState>,
      opts?: SubscribeOptions,
    ): () => void
  }
  /**
   * 获取当前快照。
   *
   * 首次调用自动初始化；SSR 环境返回占位快照（宽/高 `0`、visibility `'hidden'` 等保守默认值）。
   * 状态未变时返回同一引用。
   */
  getSnapshot: () => ViewportState
  /**
   * 获取带信号的快照。初始化与占位语义同 {@link ViewportEmitter.getSnapshot}。
   *
   * 信号包在每次事件合批 flush 时重建（计数必然递增），引用稳定性仅保证到下次事件。
   */
  getSignals: () => ViewportSignals
  /** 获取指定通道的当前订阅者数量 */
  getListenerCount: (channel: ViewportChannel) => number
  /**
   * 移除所有原生监听、清空订阅。
   *
   * 对齐 `createMediaQueryHelper` 的语义：实例本身仍可继续使用，
   * 后续 `subscribe` 会重建监听。适用于测试清理与微前端卸载。
   */
  dispose: () => void
}

export { type ScrollDirection } from './get-scroll-direction.ts'
