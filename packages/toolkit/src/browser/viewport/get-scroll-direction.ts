/**
 * 滚动方向。仅描述纵向（页面 90%+ 场景）。
 *
 * - `'up'` / `'down'`：当前帧 `scrollY` 朝哪走
 * - `null`：尚未发生过非零位移（初始状态）
 *
 * 横向滚动不在方向字段内表达，由 {@link ViewportState.isHorizontalScroll}
 * 单独以 boolean 信号呈现。
 */
export type ScrollDirection = 'up' | 'down' | null

/**
 * 计算当前帧的滚动方向。
 *
 * 单轴策略：仅以 `deltaY` 的符号判定 `up`/`down`，不考虑横向位移的方向含义。
 * `deltaY === 0` 时**保持上一次方向**——
 * 消费者通过 {@link ViewportState.scrollDeltaY} 是否为 0 自行识别静止，
 * 而非依赖方向字段归零（避免每次静止抖动）。
 *
 * 阈值为 0：任意符号变化即判定翻转，无时间窗口消抖——
 * 消抖策略留给下游消费者按需施加。
 *
 * @param prev - 上一帧的方向（首次调用传 `null`）
 * @param deltaY - 当前帧相对上一帧的纵向位移
 * @returns 当前帧的滚动方向；`deltaY === 0` 时返回 `prev`（保持）
 *
 * @example
 * ```ts
 * computeScrollDirection(null, 0) // null（初始静止仍为 null）
 * computeScrollDirection(null, 10) // 'down'
 * computeScrollDirection('down', 0) // 'down'（静止保持上次）
 * computeScrollDirection('down', -3) // 'up'（符号翻转）
 * ```
 */
export function computeScrollDirection(prev: ScrollDirection, deltaY: number): ScrollDirection {
  if (deltaY > 0) return 'down'
  if (deltaY < 0) return 'up'
  return prev
}
