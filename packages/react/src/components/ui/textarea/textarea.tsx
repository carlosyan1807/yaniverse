'use client'

import type { ReactNode } from 'react'

import type { TextareaVariantProps } from '@yaniverse/design/recipes'
import { textareaRecipe } from '@yaniverse/design/recipes'

import { withoutAsChild } from '#/components/shared/index.ts'
import { splitProps } from '#/utils/split-props.ts'

import type { TextareaProps as TextareaPartProps } from './primitives.ts'
import { TextareaControl } from './textarea-control.tsx'
import { TextareaCopyTrigger } from './textarea-copy-trigger.tsx'
import { TextareaCount } from './textarea-count.tsx'
import { TextareaLabel } from './textarea-label.tsx'
import type { TextareaRootProps } from './textarea-root.tsx'
import { TextareaRoot } from './textarea-root.tsx'
import { TextareaTextarea } from './textarea-textarea.tsx'
import type { TextareaTranslations } from './translations.ts'

// Omit 'size'：同 ui/input，原生属性与 recipe variant 交叉后坍缩，需以 variant 类型重建
export interface TextareaProps
  extends Pick<TextareaRootProps, 'classNames'>,
    Omit<TextareaPartProps, 'children' | 'value' | 'defaultValue' | 'asChild'>,
    TextareaVariantProps {
  /** 受控值。传入后由外部完全决定；未传时使用内部状态。 */
  value?: string | undefined
  /** 非受控初始值；受控模式下忽略。 */
  defaultValue?: string | undefined
  /** 值变化回调；受控与非受控模式均触发。 */
  onValueChange?: ((value: string) => void) | undefined
  /** 独立使用时的标签；与 Field 组合时由 Field 提供标签。 */
  label?: ReactNode
  /**
   * 显示复制触发器（浮于右上）。
   *
   * @defaultValue `false`
   */
  copyable?: boolean
  /**
   * 显示字数统计（浮于右下，不占布局）。
   *
   * @defaultValue `false`
   */
  showCount?: boolean
  /** 文案覆盖；优先级：此处 > ConfigProvider > 内建文案。 */
  translations?: Partial<TextareaTranslations> | undefined
  /** 无效态；同步设置文本域的 `aria-invalid` 与相关部件的状态属性。 */
  invalid?: boolean | undefined
  /** 禁用态；禁用文本域与相关触发器。 */
  disabled?: boolean | undefined
  /** 只读态；禁止修改，但允许复制。 */
  readOnly?: boolean | undefined
  /** 必填态。 */
  required?: boolean | undefined
}

/**
 * 原生 `textarea` 属性透传至内层文本域；`className` 作用于根节点；`size` 控制密度。需要组合受控值、标签、复制或计数时，使用 `Textarea.Root` 等组合组件。
 *
 * @element div
 */
export function Textarea(props: TextareaProps) {
  const {
    label,
    value,
    defaultValue,
    onValueChange,
    id,
    copyable = false,
    showCount = false,
    translations,
    invalid,
    disabled,
    readOnly,
    required,
    maxLength,
    ...rest
  } = withoutAsChild(props)

  // props 三段拆分：variant / className+classNames 归 Root，其余透传内层 textarea（多接收者，保留拆分）。
  // 三态+maxLength 不走直透——Root 单点声明（context 广播/share 面），避免状态双源；
  // maxLength 需保留原生 attr 语义，故同时经 Root context 与内层透传双通道（调用方一传，组件内自路由）
  const [variantProps, classNameProps, textareaProps] = splitProps(rest, textareaRecipe.variantKeys, [
    'className',
    'classNames',
  ])

  return (
    <TextareaRoot
      {...variantProps}
      {...classNameProps}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      translations={translations}
      id={id}
      invalid={invalid}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      maxLength={maxLength}>
      {label != null && <TextareaLabel>{label}</TextareaLabel>}
      <TextareaControl>
        <TextareaTextarea {...textareaProps} maxLength={maxLength} />
        {copyable && <TextareaCopyTrigger />}
        {showCount && <TextareaCount maxLength={maxLength} />}
      </TextareaControl>{' '}
    </TextareaRoot>
  )
}

Textarea.displayName = 'Textarea'
