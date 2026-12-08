'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

import { isMediaMatched } from '@yaniverse/toolkit/browser'

import { warning } from '#/utils/warning.ts'

import { barDriver, barEasing } from './effects/bar.ts'
import { dimDriver } from './effects/dim.ts'
import { ringDriver, ringEasing } from './effects/ring.ts'
import { rippleDriver, rippleEasing } from './effects/ripple.ts'
import type { EasingDecl, EffectDriver, EffectType } from './effects/types.ts'

export interface UsePressEffectOptions {
  /** 按压效果类型，默认 ripple */
  effect?: EffectType
  /** 禁用按压反馈 */
  disabled?: boolean
  /** 生长时长（ms），缺省 normal 300；仅管 WAAPI 生长段，opacity 明灭节拍归 effect 人格（见 recipe） */
  duration?: number
}

export interface UsePressEffectReturn {
  /** 按住态：落在特效层自身的 `data-press` 属性（opacity 通道） */
  pressed: boolean
  /** 容器 ref：driver 经它找 `parentElement` 自挂监听器（调用方只透传） */
  pressRef: React.RefObject<HTMLDivElement | null>
  /** 特效层 ref：WAAPI 靶子 + 几何行内样式落点（调用方只透传） */
  layerRef: React.RefObject<HTMLSpanElement | null>
}

const MIN_PRESS_DURATION = 225
const TOUCH_DELAY = 150
/** 生长时长缺省（跟随 normal 300；parity test 锁 `--duration-normal`） */
export const DEFAULT_DURATION = 300

/**
 * 触摸状态机（m3 同源，click 终态改直达收尾——调用方不监听 click）。
 *
 * - 鼠标/笔：down 即触发，up 收尾。
 * - 触摸：down 后等 TOUCH_DELAY——期间 up（轻点）则立即触发再收尾（最小 press 时长保底可见）；
 *   期间 cancel/leave（滚动）则静默取消（滚动不 splash）；超时未松手则触发并进入 HOLDING，up 收尾。
 * - 键盘：down 点火（repeat 过滤），up 收尾（blur 保险）；状态不进本机（keyboardActive 另轨）。
 */
const State = {
  /** 闲置 */
  INACTIVE: 0,
  /** touch down 后待判定（滑动或按压） */
  TOUCH_DELAY: 1,
  /** touch 已确认为按压 */
  HOLDING: 2,
  /** 按下后待释放（up 即收尾，无需 click 中转） */
  AWAITING_RELEASE: 3,
} as const

/**
 * effect 注册表（hook 是唯一消费者，住 hook 不单建模块）+ easing 声明表。
 *
 * dim 是纯 CSS 特效（显隐全走 `data-press` 通道），无 easing 声明——`resolveEasing`
 * 对它返回空串（driver 不消费）。token 名 + 字面 fallback 双生，parity test 锁值；
 * WAAPI 不可靠解析 var()，运行时一次性解析缓存。
 */
const DRIVERS: Record<EffectType, EffectDriver> = {
  ripple: rippleDriver,
  ring: ringDriver,
  dim: dimDriver,
  bar: barDriver,
}

const EFFECT_EASING: Partial<Record<EffectType, EasingDecl>> = {
  ripple: rippleEasing,
  ring: ringEasing,
  bar: barEasing,
}

const easingCache = new Map<string, string>()

function resolveEasing(effect: EffectType): string {
  const cached = easingCache.get(effect)
  if (cached !== undefined) return cached
  const decl = EFFECT_EASING[effect]
  let value = ''
  if (decl) {
    value = decl.fallback
    if (typeof window !== 'undefined' && typeof document !== 'undefined') {
      const computed = getComputedStyle(document.documentElement).getPropertyValue(decl.token).trim()
      if (computed) value = computed
    }
  }
  easingCache.set(effect, value)
  return value
}

/** 减速偏好查询串（事件时一次性读，走 toolkit 纯函数——不进 hook 订阅，无重渲染无 SSR 包袱） */
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

/** 按压激活键判定（Space / Enter 非长按重复），内部用，不出公共面 */
function isPressActivationKey(event: { key: string; repeat: boolean }): boolean {
  return (event.key === ' ' || event.key === 'Enter') && !event.repeat
}

/**
 * 按压反馈行为层（m3 状态机 × driver 注册表，自接线形态）。
 *
 * 监听器由 driver 经 `pressRef` 找 `parentElement` 自挂（capture）；动画构造下沉各
 * effect 文件（hook 只做：减速模式短路 → 清场上一次 → 取几何 → driver.play →
 * pressed 置位）。图层与触发器同盒（涟漪层 inset-0 贴合），圆角/颜色天然继承，
 * 免捕获。单层 latest-wins：连点 cancel 上一次，无堆积。
 * touch 滚动经 TOUCH_DELAY + cancel 双保险静默（不 splash）。
 */
export function usePressEffect(options: UsePressEffectOptions = {}): UsePressEffectReturn {
  const { effect = 'ripple', disabled = false, duration = DEFAULT_DURATION } = options

  const [pressed, setPressed] = useState(false)
  const pressRef = useRef<HTMLDivElement | null>(null)
  const layerRef = useRef<HTMLSpanElement | null>(null)
  const stateRef = useRef<(typeof State)[keyof typeof State]>(State.INACTIVE)
  const activePointerIdRef = useRef<number | undefined>(undefined)
  const keyboardActiveRef = useRef(false)
  const touchTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const finishTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const pressStartRef = useRef(0)
  const touchOriginRef = useRef({ x: 0, y: 0 })

  // unmount 清 timers（WAAPI 附着特效层，随 DOM 回收，无需处理）
  useEffect(
    () => () => {
      if (touchTimerRef.current !== undefined) clearTimeout(touchTimerRef.current)
      if (finishTimerRef.current !== undefined) clearTimeout(finishTimerRef.current)
    },
    [],
  )

  const clearFinishTimer = useCallback(() => {
    if (finishTimerRef.current !== undefined) {
      clearTimeout(finishTimerRef.current)
      finishTimerRef.current = undefined
    }
  }, [])

  /** 点火：清场 → 取几何 → driver.play → pressed 置位（显隐走 `data-press` 通道） */
  const fire = useCallback(
    (root: HTMLElement, layer: HTMLElement, originX: number, originY: number) => {
      if (isMediaMatched(REDUCED_MOTION_QUERY)) return
      layer.getAnimations().forEach((animation) => {
        animation.cancel()
      })
      clearFinishTimer()

      const rect = root.getBoundingClientRect()
      DRIVERS[effect].play(layer, {
        origin: { x: originX, y: originY },
        width: rect.width,
        height: rect.height,
        duration,
        easing: resolveEasing(effect),
      })
      pressStartRef.current = performance.now()
      setPressed(true)
    },
    [effect, duration, clearFinishTimer],
  )

  /** 收尾：最小 press 时长保底可见 */
  const endPress = useCallback(() => {
    activePointerIdRef.current = undefined
    stateRef.current = State.INACTIVE
    const elapsed = performance.now() - pressStartRef.current
    if (elapsed >= MIN_PRESS_DURATION) {
      setPressed(false)
      return
    }
    clearFinishTimer()
    finishTimerRef.current = setTimeout(() => {
      finishTimerRef.current = undefined
      setPressed(false)
    }, MIN_PRESS_DURATION - elapsed)
  }, [clearFinishTimer])

  /** 自挂监听器（m3 同构）：涟漪层找 `parentElement`，capture 订阅 down/up/cancel/leave/keys */
  useEffect(() => {
    if (disabled) return
    const root = pressRef.current
    const layer = layerRef.current
    const parent = root?.parentElement
    if (!root || !layer || !parent) return

    // 接线护栏（dev-only，生产整段消除）：触发器缺 relative 时涟漪层定位飘走，静默错位难查
    if (getComputedStyle(parent).position === 'static') {
      warning('usePressEffect', '触发器缺 relative 定位，涟漪层定位飘走')
    }

    const coordsOf = (clientX: number, clientY: number) => {
      const rect = root.getBoundingClientRect()
      return { x: clientX - rect.left, y: clientY - rect.top }
    }

    const onPointerDown = (event: PointerEvent) => {
      // down 守卫：非主指针 / 串扰指针 / 鼠标笔非主键拒绝（touch 全收，由状态机辨滚动）
      if (!event.isPrimary) return
      if (activePointerIdRef.current !== undefined && activePointerIdRef.current !== event.pointerId) return
      if (event.pointerType !== 'touch' && event.buttons !== 1) return

      const { x, y } = coordsOf(event.clientX, event.clientY)
      activePointerIdRef.current = event.pointerId

      if (event.pointerType !== 'touch') {
        stateRef.current = State.AWAITING_RELEASE
        fire(root, layer, x, y)
        return
      }

      // touch：等 TOUCH_DELAY 辨滚动还是按压（longpress 后的多余 down 为已知边缘，未处理）
      stateRef.current = State.TOUCH_DELAY
      touchOriginRef.current = { x, y }
      if (touchTimerRef.current !== undefined) clearTimeout(touchTimerRef.current)
      touchTimerRef.current = setTimeout(() => {
        touchTimerRef.current = undefined
        if (stateRef.current !== State.TOUCH_DELAY) return
        stateRef.current = State.HOLDING
        fire(root, layer, x, y)
      }, TOUCH_DELAY)
    }

    /** up：TOUCH_DELAY 内松手按轻点处理（立即点火再收尾），其余正常收尾 */
    const onPointerUp = (event: PointerEvent) => {
      if (activePointerIdRef.current !== undefined && activePointerIdRef.current !== event.pointerId) return
      if (touchTimerRef.current !== undefined) {
        clearTimeout(touchTimerRef.current)
        touchTimerRef.current = undefined
      }
      if (stateRef.current === State.TOUCH_DELAY) {
        stateRef.current = State.AWAITING_RELEASE
        fire(root, layer, touchOriginRef.current.x, touchOriginRef.current.y)
      }
      endPress()
    }

    /** cancel/leave：TOUCH_DELAY 内静默取消（滚动不 splash），否则正常收尾；leave 纯路过跳过 */
    const onPointerCancelOrLeave = (event: PointerEvent) => {
      if (event.type === 'pointerleave' && stateRef.current === State.INACTIVE) return
      if (touchTimerRef.current !== undefined) {
        clearTimeout(touchTimerRef.current)
        touchTimerRef.current = undefined
      }
      if (stateRef.current === State.TOUCH_DELAY) {
        activePointerIdRef.current = undefined
        stateRef.current = State.INACTIVE
        return
      }
      if (stateRef.current !== State.INACTIVE) endPress()
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (!isPressActivationKey(event)) return
      const target = event.target as HTMLElement | null
      // 仅父元素本体聚焦时响应（子元素聚焦的按键不归本层）
      if (target !== parent) return
      const rect = root.getBoundingClientRect()
      keyboardActiveRef.current = true
      fire(root, layer, rect.width / 2, rect.height / 2)
    }

    /** keyup 收尾（按住 Space 保持高亮，语义对齐原生 `:active`）；blur 保险（抬键收不到时） */
    const endKeyboardPress = () => {
      if (!keyboardActiveRef.current) return
      keyboardActiveRef.current = false
      endPress()
    }

    const onKeyUp = (event: KeyboardEvent) => {
      if (event.key !== ' ' && event.key !== 'Enter') return
      endKeyboardPress()
    }

    const onBlur = () => {
      endKeyboardPress()
    }

    parent.addEventListener('pointerdown', onPointerDown, true)
    parent.addEventListener('pointerup', onPointerUp, true)
    parent.addEventListener('pointercancel', onPointerCancelOrLeave, true)
    parent.addEventListener('pointerleave', onPointerCancelOrLeave, true)
    parent.addEventListener('keydown', onKeyDown, true)
    parent.addEventListener('keyup', onKeyUp, true)
    parent.addEventListener('blur', onBlur, true)
    return () => {
      parent.removeEventListener('pointerdown', onPointerDown, true)
      parent.removeEventListener('pointerup', onPointerUp, true)
      parent.removeEventListener('pointercancel', onPointerCancelOrLeave, true)
      parent.removeEventListener('pointerleave', onPointerCancelOrLeave, true)
      parent.removeEventListener('keydown', onKeyDown, true)
      parent.removeEventListener('keyup', onKeyUp, true)
      parent.removeEventListener('blur', onBlur, true)
    }
  }, [disabled, fire, endPress])

  return { pressed, pressRef, layerRef }
}
