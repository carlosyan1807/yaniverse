import type { PressEffectVariantProps } from '@yaniverse/design/recipes'

/** 按压效果类型（与 recipe 的 effect variant 同源，单一事实来源） */
export type EffectType = NonNullable<PressEffectVariantProps['effect']>

/** easing 声明：token 名 + 字面 fallback（hook 运行时解析一次并缓存；parity test 锁值） */
export interface EasingDecl {
  token: string
  fallback: string
}

/** 点火输入：hook 算好的全部运行时值（driver 只消费，不读 DOM 几何） */
export interface PressPlayInput {
  /** 归一化原点：pointer 为触点，keyboard 为元素中心（相对触发元素左上角，px） */
  origin: { x: number; y: number }
  /** 触发元素宽（px） */
  width: number
  /** 触发元素高（px） */
  height: number
  /** 生长时长（ms） */
  duration: number
  /** 解析后的 easing（CSS 值字符串；纯 CSS 特效收不到也不会用） */
  easing: string
}

/**
 * 特效 driver：`play` 构造几何并播出动画。
 *
 * 清场不归 driver——hook 点火前统一 `getAnimations().forEach(cancel)`，
 * 跨 effect 连击/切换无残留（`fill: forwards` 无处存身）。
 * 按住态显隐（`data-press` opacity 通道）归 hook，与 driver 正交。
 */
export interface EffectDriver {
  play(layer: HTMLElement, input: PressPlayInput): void
}
