'use client'

import type { ReactNode } from 'react'

import { cn } from '@yaniverse/design/styling'

import type { PortalProps } from '../portal/index.ts'
import { Portal } from '../portal/index.ts'
import { ToastDurationContext } from './context.ts'
import type {
  CreateToasterProps,
  CreateToasterReturn as CreateToasterReturnPrimitive,
  ToasterPrimitiveProps,
  ToastOptions as ToastOptionsPrimitive,
  ToastType,
} from './primitives.ts'
import { createToaster as createToasterPrimitive, ToasterPrimitive } from './primitives.ts'
import type { ToastMeta, ToastVariant } from './toast.tsx'
import { Toast } from './toast.tsx'

/** toast 数据；`meta` 收窄为 {@link ToastMeta}。 */
export interface ToastOptions extends Omit<ToastOptionsPrimitive, 'meta'> {
  meta?: ToastMeta | undefined
}

/** `update()` 的载荷：与 ark 同形，只是 `meta` 跟随 {@link ToastOptions} */
type ToastUpdatePayload = Partial<ToastOptions> | ((prev: Partial<ToastOptions>) => Partial<ToastOptions>)

/** toaster store；`meta` 收窄为 {@link ToastMeta}，其余成员与 ark 的 `createToaster` 一致。 */
export interface CreateToasterReturn
  extends Omit<
    CreateToasterReturnPrimitive,
    'create' | 'update' | 'error' | 'success' | 'info' | 'warning' | 'loading'
  > {
  create(data: ToastOptions): string
  update(id: string, data: ToastUpdatePayload): string
  error(data: ToastOptions): void
  success(data: ToastOptions): void
  info(data: ToastOptions): void
  warning(data: ToastOptions): void
  loading(data: ToastOptions): void
}

/**
 * 创建 toaster store，`meta` 类型收窄为 {@link ToastMeta}。
 *
 * @param props - store 配置（placement / max / duration / offsets 等）
 * @returns 收窄了 `meta` 的 store
 */
export function createToaster(props: CreateToasterProps = {}): CreateToasterReturn {
  return createToasterPrimitive(props) as unknown as CreateToasterReturn
}

/** 各 type 的默认显示时长（与 ark/zag `getToastDuration` 一致） */
const typeDefaultDurations: Record<string, number> = {
  info: 5000,
  error: 5000,
  success: 2000,
  loading: Number.POSITIVE_INFINITY,
  warning: 5000,
}

/**
 * 解析单个 toast 的显示时长：显式 duration > 类型默认 > 5000ms。
 *
 * @param duration - toast 上显式声明的时长（可能来自 store 默认值）
 * @param type - toast 类型
 * @returns 解析后的毫秒数；loading 为 Infinity
 */
function resolveDuration(duration: number | undefined, type: ToastType | undefined): number {
  if (duration !== undefined) return duration
  if (type !== undefined) {
    const fallback = typeDefaultDurations[type]
    if (fallback !== undefined) return fallback
  }
  return 5000
}

export interface ToasterProps extends Omit<ToasterPrimitiveProps, 'children'> {
  /** 自定义 toast 渲染（render-prop）；缺省使用 `Toast` 完整拼装（不含进度条）。 */
  children?: (toast: ToastOptions) => ReactNode
  /**
   * 默认渲染的视觉变体；自定义 `children` 时用 `<Toast variant>` 指定。
   *
   * @defaultValue `'subtle'`
   */
  variant?: ToastVariant
  /** Portal 配置；不传使用默认挂载点。 */
  portal?: PortalProps
}

/**
 * 渲染 `toaster` store 中的 toast，并注入单条显示时长。
 *
 * 未提供 `children` 时使用 `Toast` 默认渲染。toast 组经 `Portal` 挂载到当前容器之外，避免祖先的 transform / filter 干扰定位测量。
 *
 * @element div
 */
export function Toaster({ toaster, children, variant = 'subtle', className, portal, ...rest }: ToasterProps) {
  // 回调参数按 ark 的宽类型收（不是收窄后的 ToastOptions）：`ToasterPrimitive` 的
  // children 签名就是宽类型，此处不窄化即可直接透传；对用户侧 `children` 的调用
  // 方向上是「宽 → 窄」，天然成立，省掉一次断言。
  const renderToast = (toast: ToastOptionsPrimitive) => (
    <ToastDurationContext value={resolveDuration(toast.duration, toast.type)}>
      {children ? children(toast) : <Toast toast={toast} variant={variant} />}
    </ToastDurationContext>
  )

  return (
    <Portal portal={portal}>
      <ToasterPrimitive toaster={toaster} className={cn('max-sm:w-full', className)} {...rest}>
        {renderToast}
      </ToasterPrimitive>
    </Portal>
  )
}

Toaster.displayName = 'Toaster'
