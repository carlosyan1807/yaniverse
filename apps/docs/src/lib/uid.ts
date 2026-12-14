import { nextSafeInt } from '@yaniverse/toolkit'

/**
 * 生成带前缀的短 id，给服务端渲染的 DOM 元素一个页内唯一标识。
 *
 * 用途：**同页多实例的 DOM 引用**——`<svg><pattern id>` 这类必须全局唯一的 id，
 * 同一组件在一页出现多次时不能写死；`<script>` 靠它认领自己的实例
 * （`<script>` 是模块级、全局执行一次的，拿不到 frontmatter 作用域）。
 *
 * ## 为什么是序号而不是随机串
 *
 * 随机串会让**产物不可复现**：同一份源码 build 两次，`dist` 的 diff 里每次都是
 * 一批无意义的差异（CI 缓存、产物审查都受累）。
 *
 * 反过来说，模块级计数器在 SSG 下是**确定的**——同一份源码、同一渲染顺序，产出的
 * 序列完全一致。每个 build 都是新进程，从 0 开始，不需要额外上下文。
 *
 * ## 为什么按 prefix 分桶
 *
 * 单条全局序列会让互不相关的组件互相占号：插入一个 `uid('search')` 会让 table 的
 * id 整体后移，调试和 diff 都变吵。按 prefix 分桶后，各前缀独立从 1 开始，既有
 * 组件的序号不受其他前缀增删影响；同前缀仍共享计数器，所以即使两个组件误用同一
 * 前缀也不会撞 id——这比让每个消费者自持计数器更稳（后者前缀重复时无法集中发现）。
 *
 * 递增走 `nextSafeInt`：到 `Number.MAX_SAFE_INTEGER` 回绕到 0，不会因浮点精度
 * 丢失后产生重复值。代价是「插入一个同前缀的新实例会让该前缀后面的序号后移」，
 * 但这些 id 只用于 DOM 内部引用与 ARIA 关联，不参与 URL、缓存键或对外契约。
 */
const sequences = new Map<string, number>()

export function uid(prefix: string): string {
  const sequence = nextSafeInt(sequences.get(prefix) ?? 0)
  sequences.set(prefix, sequence)
  return `${prefix}-${sequence}`
}
