import { useMemo } from 'react'

import type { ViewportChannel, ViewportEmitter } from '@yaniverse/toolkit/browser'
import { createViewportEmitter } from '@yaniverse/toolkit/browser'

/**
 * 模块级单例 viewport emitter。
 *
 * toolkit 只导出工厂 {@link createViewportEmitter}，
 * 调用方负责单例化。react 包作为 viewport 的唯一消费者，在此模块级持单例点。
 *
 * 生命周期与该模块在 bundle 中的存活期一致（一般等同应用生命周期）；
 * 正常使用无需调用 `dispose()`，仅在测试 / 微前端卸载场景才清理。
 */
export const viewportEmitter: ViewportEmitter = createViewportEmitter()

/**
 * 全部 4 通道。订阅时未指定通道集合时使用。
 */
const ALL_CHANNELS: readonly ViewportChannel[] = ['scroll', 'resize', 'orientation', 'visibility'] as const

/**
 * 把 `channels` 选项归一化为标准通道数组。
 *
 * - 省略或空数组 → 全部 4 通道
 * - 单值 → 单元素数组
 * - 数组 → 原样返回
 *
 * @param channels - 钩子 `opts.channels` 字段
 * @returns 通道数组（每次调用都返回新数组实例，便于调用方按需 spread）
 */
export function resolveChannels(channels: ViewportChannel | ViewportChannel[] | undefined): ViewportChannel[] {
  if (channels === undefined) return [...ALL_CHANNELS]
  if (Array.isArray(channels)) {
    return channels.length === 0 ? [...ALL_CHANNELS] : channels
  }
  return [channels]
}

/**
 * 把 `ViewportChannel | ViewportChannel[]` 序列化为稳定字符串，
 * 用于 React hook 依赖数组。
 *
 * - 数组先排序再 join，避免顺序差异导致重订阅
 * - 单值直接返回
 * - 空数组 / 省略时返回 `'__all__'` 占位（对应 {@link resolveChannels} 把空数组归一化为全部通道；
 *   注意 toolkit emitter 层 `subscribe([])` 语义是零通道，归一化只发生在钩子层）
 *
 * @example
 * ```ts
 * channelHash('scroll') // 'scroll'
 * channelHash(['scroll', 'resize']) // 'resize|scroll'
 * channelHash([]) // '__all__'
 * ```
 */
export function channelHash(channels: ViewportChannel | ViewportChannel[] | undefined): string {
  if (channels === undefined) return '__all__'
  if (typeof channels === 'string') return channels
  if (channels.length === 0) return '__all__'
  return [...channels].sort().join('|')
}

/**
 * 把 `opts.channels` 解析为引用稳定的通道数组。
 *
 * 内部用 `useMemo` + `channelHash` 序列化做依赖：
 * `channelHash` 不变时 `channels` 引用也不变，下游 `useCallback` /
 * `useIsomorphicLayoutEffect` 依赖 `channels` 不会高频重建。
 *
 * 用 `channelHash(channels)` 而非 `channels` 本身作为 deps 的原因：
 * `channels` 是数组时每次渲染都是新引用，会让 `useMemo` 高频重算 →
 * 通道数组引用高频变化 → 下游 useCallback/Effect 高频重订阅。
 *
 * @param channels - 钩子 `opts.channels` 字段
 * @returns 引用稳定的通道数组
 */
export function useResolvedChannels(channels: ViewportChannel | ViewportChannel[] | undefined): ViewportChannel[] {
  // biome-ignore lint/correctness/useExhaustiveDependencies: channelHash 是 channels 的序列化结果，用于检测通道内容变化触发数组重建；channels 闭包变量在 useMemo 内通过 resolveChannels 间接消费，biome 静态分析无法识别此关联
  return useMemo(() => resolveChannels(channels), [channelHash(channels)])
}
