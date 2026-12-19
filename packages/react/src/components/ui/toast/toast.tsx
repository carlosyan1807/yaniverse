'use client'

import type { ReactNode } from 'react'
import { isValidElement } from 'react'

import type { ToastVariantProps } from '@yaniverse/design/recipes'
import { isBoolean, isNumber, isString } from '@yaniverse/toolkit'

import {
  IconAlertCircle,
  IconAlertTriangle,
  IconCircleCheck,
  IconInfoCircle,
  IconX,
  Spinner,
} from '#/components/icons/index.ts'
import { withoutAsChild } from '#/components/shared/index.ts'

import type { RootProps, ToastOptions, ToastType } from './primitives.ts'
import { ActionTrigger, CloseTrigger, Description, Root, Title } from './primitives.ts'
import { ToastIndicator } from './toast-indicator.tsx'
import { ToastProgress } from './toast-progress.tsx'

/** Toast 语义意图（`danger` 对应 ark 的 `error` type） */
export type ToastIntent = NonNullable<ToastVariantProps['intent']>

/** Toast 视觉变体 */
export type ToastVariant = NonNullable<ToastVariantProps['variant']>

/** 可覆盖的图标类型键 */
export type ToastIconType = 'success' | 'info' | 'warning' | 'error' | 'loading'

/** toast meta 约定键，经 `toaster.xxx({ meta })` 控制默认渲染。 */
export interface ToastMeta {
  /** 是否显示进度条。 */
  showProgress?: boolean
  /** 是否显示关闭按钮；缺省跟随 `toast.closable`。 */
  showClose?: boolean
  /** 标记位内容，替代默认图标。 */
  indicator?: ReactNode
}

export interface ToastProps extends Omit<RootProps, 'asChild'> {
  /** 要渲染的 toast 数据。 */
  toast: ToastOptions
  /**
   * 是否显示进度条；覆盖 `meta.showProgress`。
   *
   * @defaultValue `false`
   */
  showProgress?: boolean
  /**
   * 是否显示关闭按钮；覆盖 `meta.showClose`。
   *
   * @defaultValue `toast.closable !== false`
   */
  showClose?: boolean
  /** 标记位内容；覆盖 `meta.indicator` 与按类型生成的默认图标。 */
  indicator?: ReactNode
}

/** 默认图标（按 type） */
const defaultIcons = {
  success: <IconCircleCheck />,
  info: <IconInfoCircle />,
  warning: <IconAlertTriangle />,
  error: <IconAlertCircle />,
  loading: <Spinner />,
} as const satisfies Record<ToastIconType, ReactNode>

/** 有默认图标的已知 toast 类型（type guard 判定用） */
const toastIconTypeSet: ReadonlySet<string> = new Set(['success', 'info', 'warning', 'error', 'loading'])

/** type → intent 映射（error → danger、loading → neutral，其余同名直通） */
const typeToIntentMap = {
  success: 'success',
  info: 'info',
  warning: 'warning',
  error: 'danger',
  loading: 'neutral',
} as const satisfies Record<ToastIconType, ToastIntent>

/**
 * 判断 type 是否为有默认图标的已知类型之一。
 *
 * @param type - toast 类型
 * @returns 是否为 `success/info/warning/error/loading` 之一
 */
function isToastIconType(type: ToastType | undefined): type is ToastIconType {
  return type !== undefined && toastIconTypeSet.has(type)
}

/**
 * 把 ark toast 的 `type` 映射到设计系统的 `intent`（error → danger、loading → neutral，其余同名直通）。
 *
 * @param type - ark toast 类型
 * @returns 设计系统意图
 */
function typeToIntent(type: ToastType | undefined): ToastIntent {
  return isToastIconType(type) ? typeToIntentMap[type] : 'neutral'
}

/**
 * 按类型取图标；未知自定义 type 无默认图标返回 undefined。
 *
 * @param icons - 图标映射
 * @param type - toast 类型
 * @returns 对应图标节点，未知类型返回 undefined
 */
function resolveIcon(icons: Record<ToastIconType, ReactNode>, type: ToastType | undefined): ReactNode | undefined {
  return isToastIconType(type) ? icons[type] : undefined
}

/** meta 布尔控制键（showProgress / showClose） */
type ToastMetaFlag = 'showProgress' | 'showClose'

/**
 * 从 toast meta 读取布尔控制项（约定键，非布尔值回退 undefined）。
 *
 * @param meta - toast 的 meta（ark `Record<string, any>` 的自由负载）
 * @param key - 布尔控制键
 * @returns 布尔值，未设置或类型不符时返回 undefined
 */
function readMetaFlag(meta: Record<string, unknown> | undefined, key: ToastMetaFlag): boolean | undefined {
  const value = meta?.[key]
  return isBoolean(value) ? value : undefined
}

/**
 * 从 toast meta 读取标记位内容（约定键 `indicator`，非可渲染值回退 undefined）。
 *
 * @param meta - toast 的 meta
 * @returns 标记位节点，未设置或类型不符时返回 undefined
 */
function readMetaIndicator(meta: Record<string, unknown> | undefined): ReactNode | undefined {
  const value = meta?.indicator
  if (value === null || value === undefined) return undefined
  if (isString(value) || isNumber(value) || isBoolean(value) || isValidElement(value)) {
    return value
  }
  return undefined
}

/**
 * 按控制项组合标记位、标题、描述、关闭按钮、动作与进度条。
 *
 * 配合 `<Toaster>{(toast) => <Toast toast={toast} />}</Toaster>` 使用；控制项优先取 props，其次取 `toast.meta` 的约定键。`intent` 未传时按 `toast.type` 映射，未知类型用 `neutral`。
 *
 * @element div
 */
export function Toast(props: ToastProps) {
  const { toast, showProgress, showClose, indicator, intent, ...rest } = withoutAsChild(props)

  const meta: Record<string, unknown> | undefined = toast.meta
  const resolvedIntent = intent ?? typeToIntent(toast.type)
  const resolvedIndicator = indicator ?? readMetaIndicator(meta) ?? resolveIcon(defaultIcons, toast.type)
  const resolvedShowProgress = showProgress ?? readMetaFlag(meta, 'showProgress') ?? false
  const resolvedShowClose = showClose ?? readMetaFlag(meta, 'showClose') ?? toast.closable !== false

  return (
    <Root intent={resolvedIntent} {...rest}>
      {resolvedIndicator != null && <ToastIndicator>{resolvedIndicator}</ToastIndicator>}
      <div className="flex grow flex-col gap-1">
        {toast.title != null && <Title>{toast.title}</Title>}
        {toast.description != null && <Description>{toast.description}</Description>}
      </div>
      {resolvedShowClose && (
        <CloseTrigger>
          <IconX />
        </CloseTrigger>
      )}
      {toast.action != null && <ActionTrigger>{toast.action.label}</ActionTrigger>}
      {resolvedShowProgress && <ToastProgress />}
    </Root>
  )
}

Toast.displayName = 'Toast'
