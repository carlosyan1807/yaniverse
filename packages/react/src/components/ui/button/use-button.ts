'use client'

import type { MouseEvent, MouseEventHandler } from 'react'
import { useCallback, useMemo } from 'react'

import type { ButtonVariantProps } from '@yaniverse/design/recipes'

import { useConfigSelector } from '#/providers/config/index.ts'

interface UseButtonStateOptions extends Pick<ButtonVariantProps, 'variant'> {
  /** 加载态：强制 disabled、吞掉点击与涟漪（内容替换由组件层处理） */
  isLoading?: boolean
  /**
   * 启用涟漪特效（仅决定涟漪层是否渲染；接线由涟漪层自理）。
   * 四级优先（见 `useRippleEnabled`）：显式 prop > `ConfigProvider` 的
   * `button.ripple` > variant 缺省（`raised` 关，其余开）> 启用（`true`）。
   */
  ripple?: boolean | undefined
  disabled?: boolean | undefined
  /** 外部传入的 `aria-busy`（加载态缺省注入 `true`） */
  'aria-busy'?: boolean | 'true' | 'false' | undefined
  /** 外部传入的 `aria-disabled`（加载态缺省注入 `true`） */
  'aria-disabled'?: boolean | 'true' | 'false' | undefined
  onClick?: MouseEventHandler<HTMLButtonElement> | undefined
}

export interface UseButtonStateReturn {
  /** 最终 disabled 值：外部 `disabled ?? isLoading` */
  shouldDisabled: boolean | undefined
  /** 涟漪层是否渲染（禁用或加载态下为 false） */
  rippleEnabled: boolean
  /** aria 默认注入：外部未传时加载态注入 `aria-busy` / `aria-disabled`，否则透传外部值 */
  ariaProps: {
    'aria-busy'?: boolean | 'true' | 'false' | undefined
    'aria-disabled'?: boolean | 'true' | 'false' | undefined
  }
  /** 点击处理：加载态吞掉，其余透传消费者回调 */
  handleClick: MouseEventHandler<HTMLButtonElement>
}

/**
 * Button / IconButton 共享行为层：加载态派生（disabled / aria）、涟漪渲染开关、点击吞没。
 *
 * 涟漪接线由 `<Ripple />` 自理（容器内自接线 child，进 Root 即生效）——本 hook
 * 只决定渲不渲染，不管怎么动。交互行为单源维护于此。内部 hook，不经公共面导出。
 */
/**
 * 涟漪开关解析（四级优先：显式 prop > `ConfigProvider` 的 `button.ripple` >
 * variant 缺省（`raised` 关，其余开）> 启用）。
 *
 * `raised` 缺省关：拟物按压（bevel + 下沉）与 Material 涟漪是两个时代语言，
 * 默认混用不搭；全局配置仍是总闸（一句话可开回），单点显式永远逃生。
 * 触发器族（pagination/close/clear 等机器自有部件）经此单源接线涟漪，
 * 不复刻解析逻辑；行为（disabled/点击）仍归各自机器，本 hook 只给开关。
 */
export function useRippleEnabled(
  ripple?: boolean | undefined,
  variant?: ButtonVariantProps['variant'] | undefined,
): boolean {
  const configRipple = useConfigSelector((config) => config.button.ripple)
  return ripple ?? configRipple ?? variant !== 'raised'
}

export function useButtonState({
  isLoading = false,
  ripple,
  variant,
  disabled,
  'aria-busy': ariaBusy,
  'aria-disabled': ariaDisabled,
  onClick,
}: UseButtonStateOptions): UseButtonStateReturn {
  // 涟漪四级优先：显式 prop > ConfigProvider button.ripple > variant 缺省（raised 关）> 启用
  const resolvedRipple = useRippleEnabled(ripple, variant)
  // isLoading 强制 disabled：让 recipe 的 disabled:* 样式生效
  const shouldDisabled = disabled ?? isLoading

  // aria 默认注入：加载态且外部未传时注入 true，否则透传外部值（含非加载态的原样传递）
  const ariaProps = useMemo<UseButtonStateReturn['ariaProps']>(
    () => ({
      'aria-busy': isLoading ? (ariaBusy ?? true) : ariaBusy,
      'aria-disabled': isLoading ? (ariaDisabled ?? true) : ariaDisabled,
    }),
    [isLoading, ariaBusy, ariaDisabled],
  )

  // 加载态吞掉点击，其余透传消费者回调
  const handleClick = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      if (isLoading) return
      onClick?.(event)
    },
    [isLoading, onClick],
  )

  // Ripple：仅在启用且非 loading 时渲染（raised 缺省已在解析层关，显式/全局可开回，不在此压制）
  const rippleEnabled = resolvedRipple && !isLoading

  return {
    shouldDisabled,
    rippleEnabled,
    ariaProps,
    handleClick,
  }
}
