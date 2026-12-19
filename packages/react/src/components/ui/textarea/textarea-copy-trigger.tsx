'use client'

import type { MouseEvent, ReactNode } from 'react'
import { useCallback } from 'react'

import { runIfFn } from '@yaniverse/toolkit'

import { IconCheck, IconCopy } from '#/components/icons/index.ts'
import { dataAttr, useRootTranslations } from '#/components/shared/index.ts'
import type { UseClipboardError } from '#/hooks/index.ts'
import { useClipboard } from '#/hooks/index.ts'

import { useTextareaContext } from './context.ts'
import type { CopyTriggerProps } from './primitives.ts'
import { CopyTrigger, partAttrs } from './primitives.ts'
import { textareaTranslations } from './translations.ts'

// Omit 'onCopy' / 'onError'：与原生 DOM 事件处理器同名，此处语义为剪贴板结果回调，需重建类型
export interface TextareaCopyTriggerProps extends Omit<CopyTriggerProps, 'children' | 'onCopy' | 'onError'> {
  /** 触发器内容；函数形式接收已复制状态。未传时显示默认图标并在复制成功后切换。 */
  children?: ReactNode | ((isCopied: boolean) => ReactNode)
  /** 复制成功回调（接收被复制文本），toast/tooltip 等外部反馈的接入点 */
  onCopy?: ((text: string) => void) | undefined
  /** 复制失败回调（权限拒绝/环境不支持等） */
  onError?: ((error: UseClipboardError) => void) | undefined
  /**
   * “已复制”状态的保持时长（毫秒）。
   *
   * @defaultValue `2000`
   */
  timeout?: number | undefined
}

/**
 * 点击将当前值写入剪贴板。
 *
 * @element button
 */
export function TextareaCopyTrigger({
  children,
  onClick,
  onCopy,
  onError,
  timeout,
  disabled,
  ...props
}: TextareaCopyTriggerProps) {
  const { textareaRef, value, disabled: ctxDisabled, readOnly: ctxReadOnly } = useTextareaContext()
  const translations = useRootTranslations('textarea', textareaTranslations)
  const { copy, isCopied } = useClipboard({ timeout, onCopy, onCopyError: onError })

  // 禁用 = 显式 > Root 禁用 / 空值（无内容可复制）；readOnly 放行（copy 是读行为）。
  // 广播面不落 data-invalid/on-required（zag trigger 对齐）
  const isDisabled = disabled ?? (ctxDisabled || !(value.length > 0))

  const handleClick = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      void copy(textareaRef.current?.value ?? '')
      onClick?.(event)
    },
    [copy, textareaRef, onClick],
  )

  return (
    <CopyTrigger
      {...partAttrs.copyTrigger}
      type="button"
      aria-label={translations.copyTrigger}
      data-disabled={dataAttr(isDisabled)}
      data-readonly={dataAttr(ctxReadOnly)}
      disabled={isDisabled}
      {...props}
      onClick={handleClick}>
      {children !== undefined ? (
        runIfFn(children, isCopied)
      ) : isCopied ? (
        <IconCheck className="size-4" />
      ) : (
        <IconCopy className="size-4" />
      )}
    </CopyTrigger>
  )
}

TextareaCopyTrigger.displayName = 'TextareaCopyTrigger'
