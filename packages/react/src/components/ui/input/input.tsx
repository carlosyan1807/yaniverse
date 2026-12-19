'use client'

import type { ReactNode } from 'react'

import type { InputParts, InputVariantProps } from '@yaniverse/design/recipes'
import { inputRecipe } from '@yaniverse/design/recipes'

import { withoutAsChild } from '#/components/shared/index.ts'
import { splitProps } from '#/utils/split-props.ts'

import { useInputGroupContext } from '../input-group/index.ts'
import { InputClearTrigger } from './input-clear-trigger.tsx'
import { InputControl } from './input-control.tsx'
import { InputCopyTrigger } from './input-copy-trigger.tsx'
import { InputInput } from './input-input.tsx'
import { InputLabel } from './input-label.tsx'
import { InputLeading } from './input-leading.tsx'
import { InputRoot } from './input-root.tsx'
import { InputTrailing } from './input-trailing.tsx'
import type { InputProps as InputPartProps } from './primitives.ts'
import type { InputTranslations } from './translations.ts'

// Omit 'size'：原生 input 的 size 属性（number）与 recipe variant 交叉后坍缩，需以 variant 类型重建
export interface InputProps
  extends Omit<InputPartProps, 'children' | 'value' | 'defaultValue' | 'size' | 'asChild'>,
    InputVariantProps {
  /** 受控值。传入后由外部完全决定；未传时使用内部状态。 */
  value?: string | undefined
  /** 非受控初始值；受控模式下忽略。 */
  defaultValue?: string | undefined
  /**
   * 显示清空触发器；有值时可见。
   *
   * @defaultValue `false`
   */
  clearable?: boolean
  /** 独立使用时的标签；与 Field 组合时由 Field 提供标签。 */
  label?: ReactNode
  /**
   * 显示复制触发器。
   *
   * @defaultValue `false`
   */
  copyable?: boolean
  /** 前置装饰；为 null 或 undefined 时不渲染。 */
  leading?: ReactNode
  /** 后置装饰；为 null 或 undefined 时不渲染。 */
  trailing?: ReactNode
  /** 无效态；同步设置输入框的 `aria-invalid` 与相关部件的状态属性。 */
  invalid?: boolean | undefined
  /** 禁用态；禁用输入框与相关触发器。 */
  disabled?: boolean | undefined
  /** 只读态；禁止修改，但允许复制。 */
  readOnly?: boolean | undefined
  /** 必填态。 */
  required?: boolean | undefined
  /** 按 part 覆盖 className。 */
  classNames?: Partial<Record<InputParts, string>>
  /** 文案覆盖；优先级：此处 > ConfigProvider > 内建文案。 */
  translations?: Partial<InputTranslations> | undefined
}

/**
 * 原生 `input` 属性透传至内层输入元素；`className` 作用于根节点；`size` 控制密度。需要组合受控值、标签、前后缀、清空、复制或计数时，使用 `Input.Root` 等组合组件。
 *
 * @element div
 */
export function Input(props: InputProps) {
  const {
    clearable = false,
    copyable = false,
    leading,
    trailing,
    label,
    value,
    defaultValue,
    translations,
    id,
    invalid,
    disabled,
    readOnly,
    required,
    maxLength,
    ...rest
  } = withoutAsChild(props)
  // 组场景标志：InputGroup 内完全体让出内置 label（组内 label 语义归外层，同 Field 厚位
  // 勿双传原则；静默让位而非报错——组内误传初始不入渲染树，组合形态显式装配不在此列）
  const { inGroup } = useInputGroupContext()

  // props 三段拆分：variant / className+classNames 归 Root，其余透传内层 input（多接收者，保留拆分）。
  // 三态+maxLength 不走直透——Root 单点声明（context 广播/share 面），避免状态双源；
  // maxLength 需保留原生 attr 语义，故同时经 Root context 与内层透传双通道（调用方一传，组件内自路由）
  const [variantProps, classNameProps, inputProps] = splitProps(rest, inputRecipe.variantKeys, [
    'className',
    'classNames',
  ])

  return (
    <InputRoot
      {...variantProps}
      {...classNameProps}
      value={value}
      defaultValue={defaultValue}
      translations={translations}
      id={id}
      invalid={invalid}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      maxLength={maxLength}>
      {label != null && !inGroup && <InputLabel>{label}</InputLabel>}
      <InputControl>
        {leading != null && <InputLeading>{leading}</InputLeading>}
        <InputInput {...inputProps} maxLength={maxLength} />
        {copyable && <InputCopyTrigger />}
        {clearable && <InputClearTrigger />}
        {trailing != null && <InputTrailing>{trailing}</InputTrailing>}
      </InputControl>
    </InputRoot>
  )
}

Input.displayName = 'Input'
